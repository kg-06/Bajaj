require('dotenv').config();
const express = require('express');
const cors = require('cors');

const { fibonacci, getPrimes, lcm, hcf } = require('./utils');
const { askAI } = require('./ai');

const app = express();
app.use(cors());
app.use(express.json());

const EMAIL = process.env.EMAIL;

app.get('/health', (req,res) => {
  res.json({
    is_success: true,
    official_email: EMAIL
  });
});


app.post('/bfhl', async (req,res) => {

  try {

    const body= req.body;
    const keys= Object.keys(body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success:false,
        official_email: EMAIL,
        error: "Send exactly one key"
      });
    }

    const key= keys[0];
    const value= body[key];

    let result;

    switch(key) {

      case "fibonacci":
        if (typeof value !== 'number')
          throw "Fibonacci needs integer";

        result = fibonacci(value);
        break;

      case "prime":
        if (!Array.isArray(value))
          throw "Prime expects array";

        result = getPrimes(value);
        break;

      case "lcm":
        if (!Array.isArray(value))
          throw "LCM expects array";

        result= lcm(value);
        break;

      case "hcf":
        if (!Array.isArray(value))
          throw "HCF expects array";

        result= hcf(value);
        break;

      case "AI":
        if (typeof value !== 'string')
          throw "AI expects string";

        result= await askAI(value);
        break;

      default:
        throw "Invalid key";
    }

    res.json({
      is_success: true,
      official_email: EMAIL,
      data: result
    });

  }
  catch(err) {

    res.status(400).json({
      is_success:false,
      official_email: EMAIL,
      error: err.toString()
    });

  }

});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log("Server running on " + PORT));
