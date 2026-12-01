import path from "path"
import fs from "fs"
import { fileURLToPath } from "url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const UPLOADS_ROOT = path.join(__dirname, "..", "..", "uploads")

class fileService{
    toArray(files){
        if(!files){
            return []        
        }
        return Array.isArray(files) ? files: [files]
    }
    saveFiles(file, folder){
        const dir = path.join(UPLOADS_ROOT, folder)
        
        if(fs.existsSync(dir)){
            fs.mkdirSync(dir, { recursive: true})
        }
        
        const ext = path.extname
    }
}

export default new fileService()