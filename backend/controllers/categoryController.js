const slugify = require("slugify")
const categorymodel = require("../models/categorymodel")
const createCategoryController=async (req,res)=>{
    try{
        const {name}=req.body
        if(!name){
            res.status(400).send({
                Error:"Name is required"
            })}
            let existingCategory=await categorymodel.findOne({name})
            if(existingCategory){
                res.status(200).send({
                    success:true,
                    message:"Category already exists"
                })
            }
            let category=await categorymodel({name,slug:slugify(name) }).save()
            res.status(201).send({
                success:true,
                message:"New category Create Sucessfully",
                category
            })
    }
    catch(err){
        console.log(err);
        res.status(500).send({
            success:false,
            message:"Error while creating new category",
            err
        })
    }
}

const getAllCategoriesController=async (req,res)=>{
    try{
        let categories=await categorymodel.find({})
        res.status(200).send({
            success:true,
            message:"Get all Categories",
            categories
        })
    }
    catch(err){
        console.log(err);
        res.status(500).send({
            success:false,
            message:"Error while creating new category",
            err
        })
    }
}

const getSingleCategoryController=async(req,res)=>{
    try{
        const category=await categorymodel.find(req.params)
        res.status(200).send({
            success:true,
            message:"Get Single Category",
            category
        })
    }
    catch(err){
        console.log(err);
        res.status(500).send({
            success:false,
            message:"Error while creating new category",
            err
        })
    }
}

const updateCategoryController = async (req, res) => {
    try {
        console.log("Params:", req.params);
        console.log("Body:", req.body);

        const { name } = req.body;
        const { id } = req.params;

        // Validate name
        if (!name) {
            return res.status(400).send({
                success: false,
                message: "Name is required"
            });
        }

        // Update category
        const category = await categorymodel.findByIdAndUpdate(
            id,
            { name, slug: slugify(name) },
            { new: true } // return updated document
        );

        if (!category) {
            return res.status(404).send({
                success: false,
                message: "Category not found"
            });
        }

        res.status(200).send({
            success: true,
            message: "Updated successfully",
            category
        });

    } catch (err) {
        console.error(err);
        res.status(500).send({
            success: false,
            message: "Error while updating category",
            error: err.message
        });
    }
};

const deleteCategoryController=async (req,res)=>{
    try{
        let {id}=req.params
        let deleted_data=await categorymodel.findByIdAndDelete(id)
        res.status(200).send({
            msg:"Deleted Sucessfully",
            deleted_data
        })
    }
    catch (err) {
        console.error(err);
        res.status(500).send({
            success: false,
            message: "Error while deleting category",
            error: err.message
        });
    }
}

module.exports={createCategoryController,getAllCategoriesController,getSingleCategoryController,updateCategoryController,deleteCategoryController}