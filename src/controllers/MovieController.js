import Movie from "../models/Kino.js";

class MovieController {
    async Getall(req, res) {
        try {
            const movie = await Movie.find()
            res.status(200).json(movie)
        } catch (err) {
            res.status(404).json("Ошибка при получении фильма" + err)
        }
    }

    async Create(req, res) {
        try {
            const { title, description,poster,genre,year, userId} = req.body;
            const movie = await Movie.create({
                title, 
                description,
                poster,
                genre,
                year, 
                userId
            })
            res.status(200).json(movie)
        
        }catch(err){
            res.status(400).json("Ошибка при добавления фильма" + err)
        }

    }

    async DeleteMovies(req, res) {
    try {
      const { id } = req.params;
      const movie = await Movie.findByIdAndDelete(id);
      if (!movie) {
        res.status(404).json("Такого фильма не существует");
      }
      res.status(200).json("Фильм успешно удален")
    } catch (err) {
      res.status(500).json("Ошибка при выполнении запроса" + err)
    }
  }



   async Path(req, res) {
    try {
      const { id } = req.params;
      const { title, description,poster,genre,year, userId } = req.body;
      const updateMovie = await Movie.findByIdAndUpdate(
        id,
        {
            title, description,poster,genre,year, userId
        },
        { new: true },

      );

      if (!updateMovie) {
        res.status(404).json("Такого фильма не существует")
      }
      res.status(200).json(updateMovie);

    } catch (err) {
      res.status(500).json("Ошибка при обновлении фильма" + err)
    }
  }

async GetOne(req, res) {
    try {
        const { id } = req.params;
        const movie = await Movie.findById(id); 
        if (!movie) {
            return res.status(404).json({ message: "Такого фильма не существует" });
        }
        return res.status(200).json(movie);
    } catch (err) {
        return res.status(500).json({ message: "Ошибка при получении фильма: " + err });
    }
}



}

export default new MovieController();