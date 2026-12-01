import User from "../models/User.js";
import passwordService from "../services/passwordService.js";
import tokenService from "../services/tokenService.js";


class UserController {
    async register(req, res) {
        try {
            const { firstName, lastName, email, password } = req.body;
            const user = await User.findOne({ email });
            if (user) {
                res.statud(400).json({ message: "Пользователь с такой почтой уже существует" })
            }

            const hash = await passwordService.hashPassword(password);
            console.log((hash));

            const newUser = await User.create({
                firstName,
                lastName,
                email,
                password: hash,
            });

            const token = tokenService.generateToken(newUser._id);

            res.status(200).json({
                token,
                user: {
                    id: newUser._id,
                    firstName: newUser.firstName,
                    lastName: newUser.lastName,
                    email: newUser.email,
                },
            });
        } catch (err) {
            res.status(500).json("Ошибка при регистрации" + err);
        }
    }

    async login(req, res) {
        try {
            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({ message: "Email и пароль обязательны для заполнения" });
            }
            const user = await User.findOne({ email }).select("+password");
            console.log(user);

            const isPassword = await passwordService.comparePassword(
                password,
                user.password,
            );
            if (!isPassword) {
                return res.status(400).json({ message: "Неверные данные" });
            }
            const token = tokenService.generateToken(user._id);

            return res.status(200).json({
                token,
                user: {
                    id: user._id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,

                },
            });

        } catch (err) {

            return res.status(500).json({ message: "Ошибка при авторизации" });
        }
    }

    async profile(req, res) {
        const { _id, firstName, lastName, email } = req.user;
        res.json({ _id, firstName, lastName, email });
    }

    async updateUser(req, res) {
        try {
            const { id } = req.params;
            const { _id, firstName, lastName, email } = req.body;
            const updateUser = await User.findByIdAndUpdate(
                id,
                {
                    _id,
                    firstName,
                    lastName,
                    email,
                },
                { new: true },
            );
            if (!updateUser) {
                res.status(404).json("Такого пользователя не существует!")
            }
            res.status(200).json(updateUser);
        } catch (err) {
            res.status(500).json("Ошибка при обновлении" + err)
        }

    }
}

export default new UserController()