const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


const FULL_NAME = "ayush singh";        
const DOB_DDMMYYYY = "01012000";              
const EMAIL = "ayush.singh23092712@gmail.com"; 
const ROLL_NUMBER = "22BIT0485";               


const userId = `${FULL_NAME.toLowerCase().replace(/\s+/g, "_")}_${DOB_DDMMYYYY}`;

const isIntegerString = (s) => /^-?\d+$/.test(s);
const isAlphaString = (s) => /^[A-Za-z]+$/.test(s);


function buildAlternatingCapsReversed(allTokens) {
  
  const letters = [];
  for (const t of allTokens) {
    const matches = String(t).match(/[A-Za-z]/g);
    if (matches) letters.push(...matches);
  }
  const reversed = letters.reverse().join("");
  
  let out = "";
  for (let i = 0; i < reversed.length; i++) {
    const ch = reversed[i];
    out += i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase();
  }
  return out;
}

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body?.data;

    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        user_id: userId,
        email: EMAIL,
        roll_number: ROLL_NUMBER,
        message: "Invalid input: 'data' must be an array."
      });
    }

    const even_numbers = [];
    const odd_numbers = [];
    const alphabets = [];           
    const special_characters = [];
    let sum = 0;

    for (const item of data) {
      const str = String(item);

      if (isIntegerString(str)) {
        const n = parseInt(str, 10);
        sum += n;
        if (Math.abs(n) % 2 === 0) {
          even_numbers.push(str);   
        } else {
          odd_numbers.push(str);
        }
      } else if (isAlphaString(str)) {
        alphabets.push(str.toUpperCase()); 
      } else {
        special_characters.push(str);
      }
    }

    const concat_string = buildAlternatingCapsReversed(data);

    return res.status(200).json({
      is_success: true,
      user_id: userId,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: String(sum),            
      concat_string
    });
  } catch (err) {
    return res.status(500).json({
      is_success: false,
      user_id: userId,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      message: "Server error"
    });
  }
});


app.get("/", (_req, res) => res.send("BFHL API up"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on :${PORT}`));
