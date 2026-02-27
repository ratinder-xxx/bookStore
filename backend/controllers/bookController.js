import BookModel from "../models/book.js";

export const getBook = async (req, res) => {
  try {
    const book = await BookModel.find();
    res.status(200).json(book);
  } catch (error) {
    console.log("error", error.message);
    res.status(500).json({message:"Internal server error"});
  }
};
