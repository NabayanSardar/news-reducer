import { yupResolver } from "@hookform/resolvers/yup";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import type { FC } from "react";
import { useForm } from "react-hook-form";
import { articleSchema } from "../services/validation/article.validation";
import { ArticleInputField } from "../services/json/input-fileds/article.inputs";
import DynamicInput from "./DynamicInput";
import type { ArticlePaylod } from "../types/interface/news.interface";

type NewsDialogprops = {
  open: boolean;
  onClose: () => void;
};
const NewsDialog: FC<NewsDialogprops> = ({ open, onClose }) => {
    const {register, formState: {errors}, handleSubmit, reset} = useForm<ArticlePaylod>({
        resolver: yupResolver(articleSchema)
    })

    const onSubmit = (data: ArticlePaylod)=>{
console.log("data", data);
reset()
    }
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md">
      <DialogTitle>Add Article</DialogTitle>
      <DialogContent>
        <Box onSubmit={handleSubmit(onSubmit)} component="form" sx={{width: "400px", display: "flex", flexDirection: "column", gap:1}}>
             {ArticleInputField?.map((field: any) => (
              <div key={field.label}>
                <DynamicInput
                  label={field.label}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  register={register}
                  errors={errors}
                />
              </div>
            ))}
            
            <Box>

            </Box>
          <DialogActions sx={{ display: "flex", gap: 1 }}>
            <Button variant="outlined" onClick={onClose}>close</Button>
            <Button type="submit" variant="contained" sx={{ bgcolor: "green" }}>
              Add
            </Button>
          </DialogActions>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default NewsDialog;



// class Emp {
//   name: string;
//   email: string;
//   constructor(name:string, email: string){
// this.name = name;
// this.email = email
//   }
// }

// const emp1 = new Emp("xyz", "xyz@gmail.com");
// console.log("emp1", emp1);



// DO THE JOB: This component is a dialog form for adding a new article. It uses React Hook Form for form handling and validation with Yup. The form fields are dynamically generated based on the ArticleInputField configuration. When the form is submitted, it calls the createArticle function from the ArticleContext to add the new article. If successful, it shows a success toast message and resets the form; if there's an error, it shows an error toast message. The dialog can be closed by clicking the "Close" button, which also resets the form.