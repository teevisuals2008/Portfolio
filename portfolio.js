const numberedFiles = (prefix, count, extension) =>
  Array.from({ length: count }, (_, index) => `${prefix} (${index + 1}).${extension}`);

const portraitFiles = [
  "DL6A1834.jpg", "DL6A1835.jpg", "DL6A1836.jpg", "DL6A1837.jpg",
  "DL6A1839.jpg", "DL6A1840.jpg", "DL6A1842.jpg", "DL6A1843.jpg",
  "DL6A1844.jpg", "DL6A1846.jpg", "DL6A1847.jpg", "DL6A1848.jpg",
  "DL6A1895.jpg", "DL6A1897.jpg", "DL6A1904.jpg", "DL6A1906.jpg",
  "DL6A1908.jpg", "DL6A2163.jpg", "DL6A2172.jpg", "DL6A2202.jpg",
  "DL6A2212.jpg", "DL6A2215.jpg", "DL6A2236.jpg", "DL6A2247.jpg",
  "DL6A2252.jpg", "DL6A2255.jpg", "DL6A2256.jpg", "DL6A2264.jpg",
  "DL6A2265.jpg", "DL6A2269.jpg", "DL6A2275.jpg", "DL6A2278.jpg",
  "DL6A2330.jpg", "DL6A2337.jpg", "DL6A2352.jpg", "DL6A2397.jpg",
  "DL6A2400.jpg", "DL6A2405.jpg", "DL6A2408.jpg", "DL6A2409.jpg",
  "DL6A2412.jpg", "DL6A2416.jpg", "DL6A6030.jpg", "DL6A6099.jpg",
  "DL6A6105.jpg", "DL6A6113.jpg", "DL6A6677.jpg", "DL6A6680.jpg",
  "DL6A6684.jpg", "DL6A6685.jpg", "DL6A6694.jpg", "DL6A6700.jpg",
  "DL6A6823.jpg", "DL6A6829.jpg", "DL6A6833.jpg", "DL6A6835.jpg",
  "DL6A6836.jpg", "DL6A7335.jpg", "DL6A7362.jpg", "DL6A7367.jpg",
  "DL6A7504.jpg", "DL6A7727.jpg", "DL6A7852.jpg", "DL6A7897.jpg",
  "DL6A9023.jpg", "DL6A9033.jpg", "DL6A9228.jpg", "DL6A9241.jpg",
  "DL6A9260.jpg", "DL6A9274.jpg", "DL6A9287.jpg", "DL6A9296.jpg",
  "DL6A9304.jpg", "DL6A9314.jpg", "DL6A9317.jpg", "DL6A9320.jpg",
  "DL6A9344.jpg", "DL6A9362.jpg", "DL6A9382.jpg", "DL6A9427.jpg",
  "DL6A9430.jpg", "DL6A9432.jpg", "DL6A9434.jpg", "DL6A9438.jpg",
  "DL6A9443.jpg", "DL6A9456.jpg", "DL6A9457.jpg", "DL6A9462.jpg",
  "DL6A9463.jpg", "DL6A9467.jpg", "DL6A9470.jpg", "DL6A9520.jpg",
  "DL6A9526.jpg", "DL6A9532.jpg", "DL6A9541.jpg", "DL6A9543.jpg",
  "DL6A9547.jpg", "DL6A9548.jpg", "DL6A9556.jpg", "DL6A9557.jpg",
  "DL6A9559.jpg", "DL6A9563.jpg", "DL6A9597.jpg", "DL6A9604.jpg",
  "DL6A9608.jpg", "DL6A9613.jpg", "DL6A9619.jpg", "DL6A9625.jpg",
  "DL6A9632.jpg", "DL6A9640.jpg", "DL6A9644.jpg", "DL6A9806.jpg",
  "DL6A9987.jpg",
  "FQ0A0555.jpg", "FQ0A0580.jpg", "FQ0A0732.jpg", "FQ0A0735.jpg",
  "FQ0A3119.jpg", "FQ0A3138.jpg", "FQ0A3141.jpg", "FQ0A3142.jpg",
  "FQ0A3845.jpg", "FQ0A3881.jpg", "FQ0A3887.jpg", "FQ0A3967.jpg",
  "FQ0A3982.jpg", "FQ0A3987.jpg", "FQ0A3990.jpg", "FQ0A3994.jpg",
  "FQ0A3996.jpg", "FQ0A4002.jpg", "FQ0A4005.jpg", "FQ0A4007.jpg",
  "FQ0A4009.jpg", "FQ0A4013.jpg", "FQ0A4027.jpg", "FQ0A4029.jpg",
  "FQ0A4032.jpg", "FQ0A4075.jpg", "FQ0A4084.jpg", "FQ0A4093.jpg",
  "FQ0A4096.jpg", "FQ0A4108.jpg", "FQ0A4142.jpg", "FQ0A4163.jpg",
  "FQ0A4178.jpg", "FQ0A4186.jpg", "FQ0A4198.jpg", "FQ0A4211.jpg",
  "FQ0A4211-new.jpg", "FQ0A4218.jpg", "FQ0A4222.jpg", "FQ0A4227.jpg",
  "FQ0A4230.jpg", "FQ0A4241.jpg", "FQ0A4244.jpg", "FQ0A4259.jpg",
  "FQ0A4264.jpg", "FQ0A4273.jpg", "FQ0A4299.jpg", "FQ0A4307.jpg",
  "FQ0A4313.jpg", "FQ0A4320.jpg", "FQ0A4324.jpg", "FQ0A4326.jpg",
  "FQ0A4329.jpg", "FQ0A4334.jpg", "FQ0A4347.jpg", "FQ0A4350.jpg",
  "FQ0A4352.jpg", "FQ0A4358.jpg", "FQ0A4366.jpg", "FQ0A9672.jpg",
  "FQ0A9681.jpg", "FQ0A9706.jpg", "FQ0A9713.jpg", "FQ0A9720.jpg",
  "FQ0A9722.jpg", "FQ0A9728.jpg", "FQ0A9729.jpg", "FQ0A9730.jpg",
  "FQ0A9735.jpg", "FQ0A9740.jpg", "FQ0A9744.jpg", "FQ0A9753.jpg",
  "FQ0A9755.jpg",
  "kenia0299.jpg", "kenia0303.jpg", "kenia0315.jpg", "kenia0322.jpg",
  "kenia0325.jpg", "kenia0329.jpg", "kenia0331.jpg", "kenia0350.jpg",
  "kenia0359.jpg", "kenia0362.jpg", "kenia0369.jpg", "kenia0373.jpg",
  "kenia0376.jpg", "kenia0381.jpg", "kenia0383.jpg", "kenia0390.jpg",
  "kenia0397.jpg", "kenia0398.jpg", "kenia0409.jpg", "kenia0412.jpg",
  "kenia0416.jpg", "kenia0423.jpg"
].map((filename) => `MY PORTRAITS/${filename}`);

window.portfolioGroups = [
  {
    id: "ad-gacuti",
    title: "Ad Photos — Gacuti",
    category: "campaign",
    summary: "Advertising · 10 designs",
    files: numberedFiles("Ad photos Gacuti", 10, "jpg")
  },
  {
    id: "design-posters",
    title: "Design Posters",
    category: "campaign",
    summary: "Poster design · 7 designs",
    files: [
      ...numberedFiles("Design Posters", 7, "jpg").filter(
        (filename) => filename !== "Design Posters (2).jpg"
      ),
      "Happiest Birthday to our Presidentpaulkagame Wishing you many more years of leadership Design .jpg"
    ]
  },
  {
    id: "menus",
    title: "Menus",
    category: "branding",
    summary: "Menu design · 2 designs",
    files: ["Menus (2).jpg", "Menus (1).jpg"]
  },
  {
    id: "music-cover-art",
    title: "Music Cover Art",
    category: "social",
    summary: "Cover artwork · 2 designs",
    files: numberedFiles("Music Cover art", 2, "jpg")
  },
  {
    id: "partners-logos",
    title: "Partner Logos",
    category: "branding",
    summary: "Logo design · 8 designs",
    files: [
      "Partners Logos.jpg",
      "Partners Logos (1).jpg",
      "Partners Logos (1).png",
      ...numberedFiles("Partners Logos", 6, "jpg").slice(1)
    ]
  },
  {
    id: "partners-welcome",
    title: "Welcome Aboard Designs",
    category: "campaign",
    summary: "Maisha Opticals + partner welcomes · 4 designs",
    files: numberedFiles("Partners welcome Aboard", 4, "jpg")
  },
  {
    id: "posters",
    title: "Posters",
    category: "campaign",
    summary: "Poster design · 6 designs",
    files: [
      "Poster (1).gif",
      ...numberedFiles("Poster", 5, "jpg")
    ]
  },
  {
    id: "my-portraits",
    title: "My Portraits",
    category: "portraits",
    summary: `Portrait photography · ${portraitFiles.length} photos`,
    files: portraitFiles
  }
];
