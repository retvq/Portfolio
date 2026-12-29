// Body l, "By numbers".
// One number per project, drawn very large and cut out of the page like a stencil, with that project's painted sky behind it.
// Nothing is explained here: a number, what it counts, and the name of the project, which opens its story.
// It is a countdown: 100, 60+, a word in between, then 3, 2, 1, 0 without a stop. Then it is night and the stars are out, and then it is morning, which is now.
(function(){

  // The numerals, drawn for this page: thick where the stroke goes down, a hair where it goes across.
  // [width, outline]. 1000 high, and every move is relative, so a digit can be put down anywhere with one M in front
  var DRAWN={
    '0':[650,'m325-14c-25.8 .2-51.2 3-75.9 10.4c-134.5 40.3-203.8 186.3-230.9 313.3c-13.4 62.5-18.2 126.4-18.2 190.3c0 63.8 4.8 127.8 18.2 190.3c27.1 127 96.4 273 230.9 313.3c24.8 7.4 50.1 10.2 75.8 10.4c25.8-.2 51.2-3 76-10.4c134.5-40.3 203.8-186.3 230.9-313.3c13.4-62.5 18.2-126.4 18.2-190.3c0-63.9-4.8-127.8-18.2-190.3c-27.1-127-96.4-273-230.9-313.3c-24.7-7.4-50.1-10.2-75.9-10.4zm.1 994c-69.3-2.3-96.2-210.5-102-257.8c-6.1-50.5-9.3-101.3-11-152.1c-2.5-74.2-1.2-148.7 4.3-222.7c6.3-83.6 18-186.2 50.6-264.6c10-23.8 27.9-61.8 58.1-62.8c28.7 .9 46.3 36.2 56.2 58.8c33.8 77.8 46 185.2 52.3 268.5c5.7 76.9 6.8 154.2 4 231.3c-1.8 50.4-5.4 100.8-11.6 151c-5.8 46.2-33.2 248.2-100.9 250.4z'],
    '1':[510,'m3 970c-7.5 .7-8 27.7-.6 29.9l504.6 .1l.6-.1l1.1-.4l.4-.4l.7-1c2.5-8.4 3.5-18.7-.3-26.8l-.8-.8l-.6-.3l-1.1-.2l-75.3 0c-54.9-4.4-71.4-26-71.7-80l0-887c-.2-1.1 0-.6-.4-1.4l-.7-.9c-.6-.4-1.2-.6-1.9-.7l-93.3 0c-2.8 .1-14.8 18.7-17.8 22.2c-14.2 16.6-31.7 30-50.8 40.5c-41.2 22.7-88.7 32.4-135 37.4c-8.3 .9-56.2 3-58.8 4.3l-.8 .9c-4 7.7-2 18.4-.4 26.6l.6 1c3.7 3.4 11.2 1.1 15.8 1.2c37 .7 102.9 .2 124.3 38.1c7.4 13 9.1 28.1 9.2 42.8l0 675c-.3 54.4-16.6 74.9-71.3 80l-75.7 0z'],
    '2':[612,'m3 1000l596.1 0l.6-.1l1-.4l.5-.3l.6-1c.3-.7 .2-.3 .3-1.1l9.8-314c-.5-8-27.1-6.4-31.3-2.2c-2.6 2.7-1.2 7.4-1.5 11.2c-4.2 49-13.7 157.4-70.5 176.9c-22.5 7.8-49.6 .6-70.9-8c-47.4-19-80-41.5-131.3-50.8c-23.6-4.2-47.7-5.7-71.6-4c-3.4 .3-10.3 3-12.1-1.5l0-.9l.2-.8c2.5-4.6 32.3-29.1 38.3-34.5c27.8-25.2 55.2-50.9 81.7-77.6c120.5-121.4 231.3-272.5 210.7-453.2c-6-53.5-24.5-105.8-56.8-149.2c-22.7-30.5-52-56-85.7-73.6c-88.1-46-212.1-41-277.2 41.4c-23.7 29.8-32 58-40 94.5c-.2 1.1-1 1.6-1.9 2.1c-109.2 18.3-125.3 163.1-25.7 203.4c19.4 7.8 41.3 9.9 61.7 5.4c73.1-16.2 109-102.6 64.9-164.5c-14.7-20.5-35.3-34.5-59.5-41.6c-2.1-.6-4.4-.6-5-2.9c-1.3-4.5 2.2-12.6 3.4-16.9c9.6-36.1 30.9-68.6 62.4-89.3c22.6-14.8 48.9-23 75.7-25.6c4.9-.4 10.7-1.7 15.5 0c49.6 17.4 55.1 207.7 54.6 249.1c-.2 20.7-1.5 41.3-4.3 61.9c-6.9 52-21.8 102.7-40.8 151.4c-44.4 113.5-110.5 217.9-181 316.7c-36.3 50.9-74.7 100-113.2 149.2c-.2 .2-.6 .8-.6 1c-.2 15.6-.1 31.2-.1 46.8c0 1.8 1.4 2.8 3 3z'],
    '3':[566,'m97.1 138.7c-11 3-21.5 4.5-31.8 9.6c-96.5 48.1-63 192.8 44.7 193.7c23.9 .2 47.2-8.7 65.5-23.8c48.5-40 47.9-118.3-1.3-157.5c-10.9-8.6-22.9-14.6-36.1-18.7c-1.7-.6-3.9-.6-4.7-2.5c-1.7-3.8 4.1-18.9 5.6-23.1c16.4-48 55.5-82.8 105.3-92.9c9.1-1.9 20.7-4.6 30-3.2c27.9 4 37.6 118.1 38.7 133.1c2.4 31.6 3.2 63.4 2.9 95.1c-.3 35.6-1.8 71.3-7.3 106.5c-4.1 25.3-9.9 52.2-24 74.1c-10.6 16.5-26.5 27.8-46.7 27.9c-18.3 .1-36.6-.1-54.9 0c-1.2 0-2 .7-2.6 1.6l-.4 1.1c0 9-.2 17.9 .1 26.9c0 1.2 1.5 2.4 2.6 2.4c18.5 .1 36.9-.1 55.4 0c29.2 .2 52.2 18.6 67.6 42.2c20.1 30.8 29.8 67.9 36 103.7c4.8 28.3 7.2 57 8 85.7c1.6 57.4-3.2 209.8-50.2 251.2c-11.3 9.9-23.8 8.5-38 6.7c-33.4-4.3-65.1-18.6-89-42.5c-14.6-14.6-25.7-32.2-33.8-51.2c-.8-2-3.4-6.2-2.9-8.8c.2-.7 .7-1.6 1.3-1.9c13-5.6 24.2-9 35.9-17.8c14-10.6 25.6-24.7 32.9-40.7c30.9-67.6-13.7-146.6-88.5-153.2c-114.4-10-162.7 143.7-63.4 201.1c9.7 5.7 20.4 9.8 31.5 12.1c4.3 .9 9.3 .9 13.5 2.2l.9 .6c3.3 3.9 5.4 14.6 7.6 19.8c12.9 30.9 33.4 58.7 60.4 78.7c41.3 30.7 92 39.9 142.5 36.2c166.4-12.2 269.5-146.1 254-309.5c-5-52.1-21.8-103.8-52.9-146.3c-26.3-35.9-62.7-63.9-104.9-78.5c-5-1.7-23.8-5.5-26.5-7.9l-.5-1c-.2-.8-.1-.4-.1-1.2l.3-1.1c1.7-2.7 19.7-10.5 23.9-13c46.2-27.9 80.3-73.1 98.9-123.3c55.4-149.7-21.3-321.6-188.1-343.1c-40.3-5.2-82.6-1.7-119.6 16.1c-41.9 20.3-73 56.9-88 100.8c-3.6 10.5-5.3 21.3-8.3 31.9c-.2 .9-.9 1.3-1.5 1.7z'],
    '5':[560,'m96 461.8c.3 5.6 2.5 10.4 7.2 13.6c14.3 9.6 22.3-5.6 29.6-14.9c5.2-6.7 10.9-13 17.1-18.7c11.8-10.9 25.2-20.1 39.5-27.4c27.2-13.8 57.4-21.1 87.8-23.5c5.6-.5 13.6-2.5 18.8 .7c43.3 26.3 47.5 234 47.9 275.2c.7 62.2-4.7 269-63.8 308c-10.7 7-22.6 5.1-34.7 3.1c-43.3-6.9-80-33.2-100.6-71.9c-2.4-4.5-7.3-11.2-7.1-16.5c.3-.8 .6-1.7 1.5-2c7.1-3.1 14.3-5.3 21.2-9c28.2-15.7 48.3-43.9 54-75.7c19.5-110.6-124.5-174.2-192.6-83.8c-14.8 19.6-22.6 44.2-21.7 68.8c1.1 31.4 16.4 62.1 41.4 81.3c14 10.8 30.3 18.2 47.7 21.2c3.7 .7 8.9 .2 12.2 2c2.8 2.8 6.7 16.1 8.8 20.6c14.1 30.1 36.1 56.4 64.3 74.2c43.4 27.4 95.7 31.4 145.3 22.6c289.8-51.3 320.8-519.6 77.1-630.3c-62.3-28.3-137.1-27.8-200.6-3c-16.8 6.5-32.8 14.8-47.5 25.2c-5.1 3.6-9.8 8-15 11.6c-.7 .5-1.7 .4-2.5 .2l-1-.6c-.6-.8-.9-1.5-.9-2.4l10.9-238.3c.3-1.2 1.1-2.3 2.5-2.5c1.2-.2 42.6 11.5 48 12.6c53.7 11.4 123 18.6 177.4 11.4c101.1-13.5 156.4-82.2 175.2-179.2c.8-4.6 6.5-24 2.6-27.3l-1.1-.5l-.9 0c-6.8 1.7-15 7.4-21.7 10.3c-13.1 5.5-26.6 10-40.4 13.5c-87.5 22.8-182.2 15.7-270.7 3.2c-20-2.8-39.9-6-59.7-9.6c-10.6-1.9-10.3-1.9-20.9-3.9c-2.5-.5-10-3.8-10.8 1.4l-23.8 460.3z'],
    '6':[646,'m216 477.6l-.8-.1l-.8-.4l-.6-.7c-2.4-4.3 1.7-49.6 2.3-57.3c7.2-104.2 34.9-324 134.9-384.9c53.1-32.3 116.7-7 140.8 47.6c4 8.8 8.9 20 9.3 29.8c.1 .9-.7 2-1.5 2.4c-2.7 1.1-6 1.5-8.8 2.4c-7.8 2.4-15.3 5.7-22.3 9.9c-18.5 11.1-33.1 28.2-41.2 48.2c-35.3 87.3 61.6 171.8 142.7 124.1c59.4-34.9 67.5-118.5 14.3-163.2c-8.9-7.4-19.1-13.5-30.1-17.4c-4-1.4-14.9-2.7-17.6-5.2c-1.3-1.2-6.4-25.3-7.7-29.4c-16.7-50.3-57.1-88.6-110.4-96c-25.6-3.6-52.4-.8-77.7 3.1c-239.2 37.5-332.9 282.2-340.2 497.2c-2.6 74.2 3.5 149 21.7 221.1c37.5 149 137.5 304 307.7 305.2c57.5 .4 115.7-13.6 165.7-42.3c54.2-31 97.3-79.1 122.6-136.2c21.4-48.2 29.6-101 27.3-153.5c-6.6-149.8-100.4-279.8-257.6-289.6c-112.8-7-166.9 84.7-172 85.2zm147.9-53.1c6.5 0 13.1 5.2 17.5 9.4c76.8 74.3 84 542.4-51.6 546.1c-97-5-114.6-312.8-116.8-376.7c-.5-16.3-1.9-33.2-.8-49.5c.3-5.2 12.2-26.5 15.4-32.1c29.2-52.7 74.7-91.9 136.3-97.2z'],
    tower:[510,'m3 1430c-7.5 .7-8.1 27.7-.6 29.9l504.6 .1c8.4-.8 3.1-26.8 2.8-28.1c-.5-.9-.8-1.2-1.7-1.7l-1.1-.2l-75.3 0c-54.9-4.4-71.4-26-71.7-80l0-1347c-.3-1.8-1.2-2.8-3-3l-93.3 0c-2.8 .1-14.8 18.7-17.8 22.2c-14.2 16.6-31.7 30-50.8 40.5c-41.2 22.7-88.7 32.4-135 37.4c-8.3 .9-56.2 3-58.8 4.3l-.8 .9l-.4 .8c-1.2 8.5-1.6 17.3 0 25.8l.6 1c3.7 3.4 11.1 1.1 15.8 1.2c37.5 .8 102.7 .1 124.4 38.3c7.4 12.9 9 28 9.1 42.6l0 1135c-.3 54.4-16.6 74.8-71.3 80l-75.7 0z'],
    lean:[655,'m453 471.4c-.9-1-1.8-3.4-.1-4.4c9.7-5.7 20.9-9.3 30.9-14.8c37.5-20.7 70.2-49.8 96.8-83.3c70.7-89 115.4-248.2 19-336c-26.4-24-60.3-38.1-95.3-43.8c-79.4-12.8-159.4 15.3-212.4 75.9c-13.3 15.2-24.8 32.1-34.1 50c-1.7 3.4-9.3 21.9-11 23.2c-2.8 2.1-14.8 3.1-18.9 4.2c-11.1 3.3-21.9 7.9-31.9 14c-50.7 31.1-93.6 110.5-44.4 161.7c20.9 21.9 52.9 27.5 81.7 21.7c55.9-11.3 105-62.9 106.6-121c.4-16.3-3.8-33.5-13.1-47c-8.5-12.4-20.5-22.2-34.6-27.7c-2.3-.8-9.9-1.5-10.3-5.1c-.4-4.1 4.5-10.8 6.3-14.4c18.3-35.3 46.6-65.4 82-83.9c20.9-10.9 43.8-17.6 67.2-19.8c4.3-.4 10.4-2 14.5-.1c14.4 6.8 13.8 41.6 13.7 54.5c-.7 66.5-15.9 133.5-32.5 197.6c-13.7 52.8-48.6 183.6-120.1 184.1c-18.5 .1-37-.1-55.5 0c-.9 0-2.4 .6-2.6 1.5c-2.4 9-4.5 18.3-6.4 27.4c-.3 1.4 1.3 3.1 2.7 3.1c18.2 .1 36.4-.1 54.6 0c26 .2 45.5 15.6 56.3 38.7c36.1 77.1-2.3 228.6-28.5 305.3c-13 37.8-47.8 131.9-90.7 145.6c-12.2 3.9-27.9 .2-40-2.5c-43.1-9.5-75.3-40-86-82.9c-1-4-4.9-15.1-2.1-18.5l.7-.5c56-16.4 104.5-66.1 106.2-126.7c.4-17.3-4-35.4-13.9-49.7c-11.8-17.3-29.7-28.9-50.1-33.4c-33.2-7.5-67.8 3.1-95.4 21.6c-46.6 31.3-82.6 100.1-50.2 153.4c9.4 15.5 24.5 27.5 41.7 33.3c3.3 1.1 23.7 5 24.1 6.4c2.7 9.1 2.6 19.4 4.9 28.7c8.6 34.4 28.9 64.7 59.4 83.4c39 23.9 86.9 25.7 131.1 20.3c173.8-20.9 309.7-172.4 312.3-347.4c.7-51.9-12.5-106.2-48.6-145.1c-17.9-19.3-40.5-33.6-65.4-42c-5.7-1.9-13.5-2.4-18.6-5.6z'],
    hand:[949,'m790.4 481.5l-.1-1.2c.7-3.1 4.6-3.7 7-5c22-11.5 42.3-25.3 61.4-41.2c58.4-48.9 135.8-160.1 57.6-226c-19.8-16.7-46.2-23.5-71.3-26.2c-41.4-4.5-83.3-.7-123.8 8.5c-29.2 6.7-58 15.6-86.3 25.2c-4.7 1.6-12.7 6.5-17.8 5.4c-5.5-3-5-20-28.6-18.9c-14.8 .6-22.8 12-32.7 21.4c-10.8 10.2-20.9 21.1-32.6 30.1c-15.4 12-34.5 16.6-51.1 26.4c-20.6 12.1-31.4 34.9-29.7 58.7c.8 10.9 5 24.3 15.1 30.2c7.1 4.1 15.8 3.9 23.4 1.1c8.7-3.2 24.3-14.3 32.3-18.7c24.5-13.7 49.5-26.4 75.1-38.1c54-24.7 159.7-64.7 219.1-44.8c8.1 2.7 16.2 5.9 20.1 14c9.6 19.7 .1 46.7-8.7 64.9c-39.6 80.8-165.6 110.3-245.3 119.5c-17 2-34.2 3.5-51.3 4.1c-30.8 1-52.8 1.9-67.2 33.5c-5.2 11.4-6.5 25.3-3 37.4c6 20.7 28.4 28 48 24.5c11.7-2 23.1-7.3 34.5-10.6c13.4-4 27.2-7.1 41.1-9.1c51.9-7.3 198.6-11.4 223.1 49.3c9.8 24.1 0 46.9-9.6 69c-20.2 46.8-49.8 89-86.6 124.2c-116.3 111.5-315.2 176.1-472.8 130.3c-35.2-10.2-76.9-29.6-93.3-64.9c-6.9-14.7-9-31-8.9-47.1c.1-15.6 2.6-32.9 9.7-47c20.8-40.9 79.2-74.8 119.9-90.8c10.5-4.2 21.4-7.7 32.5-9.6c21.1-3.6 47.6 0 50.2-29.6c.7-8-1-16.4-6.5-22.6c-21.3-24-113.8 4.6-139.2 13.5c-18.4 6.4-36.3 14.1-53.8 22.8c-26.9 13.3-52.8 29.4-75.2 49.6c-26.9 24.2-43.8 54.4-56.3 88.1c-13.1 35-12.3 77 5.2 110.4c26.5 50.7 86.7 75.4 138.8 88.9c48.9 12.6 100.5 19 150.9 18.9c199.7-.4 499.8-87.9 584.9-288.8c15.8-37.5 26.7-78.5 18.1-119.2c-18.3-86.2-114.8-106.7-116.3-110.5z']
  };

  // The 517 stars that make up "500+", two letters for across and two for down, both halved and in base 36
  var STARS='0dam0db90jbw10a112as14bi14c61j6j1k5t1m541o4a1ob71q3h1qal1rbu1t1w1u2n1u9y1ucj1w661x0l1y1622da29b42b222c5u2ebs2hag2i0o2j1e2n2h2odt2sb82w5m2x1v310s382k3c1b3i1y3i5g3ie23q2k3r0s3w1h4222'+
    '46dy465g4a2o4c154hde4j0q4k1k4m264ncu4s5k4u684u2m4udu4wbf4ycg4ybz4yag4z7k521v538v53aw54a054d4549i5519566s560q56885e2h5eb85edl5icg5ibu5k7c5l5w5lac5o1q5o9p5r0y5r8w5u825vay5vcw5w2d5xdc'+
    '5z6f5zc860bk681a687869ak6b9y6c206c8q6c9e6ec26i0o6i7x6icr6jbi6m6o6mb16r1k6v8e6wc76wai6y9v6y96707e720z74bk790e7a827caw7g8r7i9g7ia88i808k8y8k7c8k6o8o588q5x8u9q8w3s8w4g8wa98w8g8y7x9093'+
    '94ar94789533996g9b549cbd9d2m9e7u9f3g9f3z9g9c9i8l9ia49k279lby9m5p9o4m9oao9q2y9r6y9u7i9u1u9u6c9vci9w9o9y859yb89z2ga041a23ia490a55aa5aea6bua81vaa1aac2xac6wacciac8iacd3ad5zad7oaf4oag2g'+
    'ag9uaiayai40am9eao10ao1mao24aoacaoc3apbgaq3fascsau7yaw78aw6kaw2sax56ay5uay8hay93b04eb0dib49wb41vb417b43sb5aib7b2b8cyb90mba32babobac7bb2gbi1xbo1ebocnbodwbpd9bq0xc10ec2dmcee0cn09cye0'+
    'dd0edgdzdmdidpd2dq10dwcoe01ge4c8e4dte522e60ke7d9e82qeabrecbaeccqed3eeea9ei46ei9keiarekdjel4rem8aem7een64en8yeo5geo10eqceeqcyer2aes2yes6oes1oesbqev9zew3kezdaf27wf3b6f546f5aif5c5f750'+
    'f79bf82ofa76fc8ifc20fe1gfe3cfecqfe5rfg6efibofj9wfl4mfo94fpazfq2sfr40fr7ufuc6fv28fvagfy51fy3gg25zg278g48jg49sg4bpg46kg62qg64hg8b9ga5gga9agc7wge37gi3rgiamgp7ggp9wgq4agq4ygu8mgu98gu6h'+
    'gw5th282h274hy7qhy6ohz7ai062i15ki18qi24qi39ei486i643ic3mig54iga3ii74ik35ik6fik7qikauim3zim4kip2oiq99ir5qis8kiubjiy3fj052j12aj26vj32xj33wj34ij584j6acj86cj89nj97ijacajc5oje1xjfazjh3j'+
    'ji8sji2jji46jk1hjk32jm4qjo5ajq6yjq81jrbmjs64jscwjs9djua8jy3qjz12k02ak14ek21sk22qk436k67gk85ok88wk8c8ka53ka6ukc84kc69kcarkf9vkfdekh29kh4gki1eki3hki3ykk0sknbjkp2tkucokv23l00el11il60y'+
    'l7doli0llu08lue0mg0amqdwn00kn8d4na19nh1xnicfnkdqnm0nnmbgnq2inuannu34nu3vnu9ynv1fnw8kny65ny7snyd6o097o05ko14eo26mo3bro477o450o820o8b4o9cdob86oc10od8oof3cog9yoi60ok2jokahol3yom6oom9e'+
    'omcyom7qoo1hosbqos4kos53os78ou8wowb2oy8aoy31p0cep05op21yp49xp63mp668p77tp99dpa6qpa2fpaaipb8spc47pcbape78pf5apfbupk4qpm8epm30po5wpp9spq7kprazps94pu7ypv3mpv70pw6ipyaeq046q355q79tq84q'+
    'q88mq866qa98qc5nqd73qd83qe7kqi6orp6ysf6wt46ztt76tu6ctv5ktw4stw98tw8ltx7wua6yuy6zvi70w86y';
  var OURS=352;                                   // the yellow one

  // ---- the stencil
  // "60+" becomes one outline: the digits side by side, the plus smaller and higher
  function outline(text,gap){
    var x=0, d='';
    text.forEach(function(c){
      if(c==='+'){ d+='M'+(x+6)+' 262v44h146v146h44v-146h146v-44h-146v-146h-44v146z'; x+=348+gap; return; }
      d+='M'+x+' 0'+DRAWN[c][1]; x+=DRAWN[c][0]+gap;
    });
    return {w:x-gap,d:d};
  }
  // A sheet of the page's own paper lies over the sky, and the number is the hole in it. That is far cheaper than a mask:
  // the sky drifts below, the sheet never has to be painted again. Its shadow is the outline once more, drawn wide and blurred
  // under the sheet, so that only the inner half shows. (A real drop-shadow left hairlines at the edge of the sheet in Safari.)
  function cut(text,sky,o){
    o=o||{}; var n=outline(text,o.gap||30), h=o.h||1000, W=n.w+40, H=h+68;      // a little margin all round
    var box=' viewBox="-20 -34 '+W+' '+H+'" aria-hidden="true">';
    var far=Site.sky(sky,0); if(/^l-/.test(sky)) far=far.replace('data-sky','data-wide data-sky');      // the skies made for this page come in one size
    return '<div class="l-cut" style="aspect-ratio:'+W+'/'+H+'"><div class="l-hole"><div class="l-far">'+far+'</div><svg class="l-deep"'+box+(o.shade||'')+'<path d="'+n.d+'"/></svg></div>'+
      '<svg class="l-paper"'+box+(o.lit||'')+
      '<path class="l-sheet" fill-rule="evenodd" d="M-300-300H'+(n.w+300)+'V'+(h+300)+'H-300z'+n.d+'"/>'+(o.on||'')+'</svg></div>';
  }
  function mon(id){ return '<div class="l-mon" data-cover="'+id+'-calm-b"></div>'; }

  // The 3 comes in three versions, like everything UtilDraw makes. The one you pick is painted, the others wait
  function pick(k,i){
    return '<button class="l-pick" aria-pressed="'+(i===0)+'"><span class="l-sr">'+['Upright','Leaning','By hand'][i]+'</span>'+cut([k],'dawn')+'</button>';
  }

  // The 1 is a tower, 150 to 360 across: floors and panes in the colour of the page, and one flat with the light on, now here, now there
  function floors(){
    var o='M219 240V1340M291 240V1340', y;
    for(y=240;y<=1340;y+=100) o+='M146 '+y+'h218';
    return '<path class="l-floors" d="'+o+'"/>';
  }
  function lights(){      // [pane, floor]. A little larger than the pane: what is too much lies under the paper
    return [[1,3],[2,8],[0,6]].map(function(p,i){ return '<rect class="l-lit l-lit'+i+'" x="'+(147+72*p[0])+'" y="'+(240+100*p[1])+'" width="72" height="100"/>'; }).join('');
  }

  function stars(){
    var d=['','',''], us;
    STARS.match(/.{4}/g).forEach(function(s,i){
      var x=parseInt(s.slice(0,2),36)*2, y=parseInt(s.slice(2),36)*2-14;
      if(i===OURS) us=[x,y]; else d[i*7%3]+='M'+x+' '+y+'h0';
    });
    return '<svg class="l-stars" viewBox="-20 -40 2380 1080" aria-hidden="true">'+d.map(function(p,i){ return '<path class="l-st'+i+'" d="'+p+'"/>'; }).join('')+
      '<circle class="l-glow" cx="'+us[0]+'" cy="'+us[1]+'" r="74"/><circle class="l-us" cx="'+us[0]+'" cy="'+us[1]+'" r="25"/></svg>';
  }

  // ---- the words, one line for each sentence. n is only heard: the eye has the picture
  function say(n,line,id,name,more){
    return '<div class="l-t rv"><h3><span class="l-sr">'+n+' </span>'+line.join(' <br>')+'</h3>'+(more?'<p>'+more+'</p>':'')+(id?'<button class="l-to" data-story="'+id+'">'+name+Site.ico.arr+'</button>':'')+'</div>';
  }
  function number(cls,inner,text){ return '<section class="l-s '+cls+'"'+(cls==='l-100'?' id="work" data-off="0"><h2 class="l-sr">My work, by numbers</h2>':'>')+'<div class="l-n l-tap">'+inner+'</div>'+text+'</section>'; }
  function script(w){ return '<em class="sc l-ab" aria-hidden="true">'+w+'</em>'; }

  BODIES.l={
    n:'By numbers',
    d:'One number per project, with its sky showing through.',

    html:function(){
      return number('l-100',cut(['1','0','0'],'l-100')+script('about')+mon('utilpulse'),
          say('About 100',['people see where their day&nbsp;goes.'],'utilpulse','UtilPulse'))+
        number('l-60',cut(['6','0','+'],'l-60')+mon('devhack'),
          say('60+',['companies backed our college hackathon.','I signed most of them.'],'devhack','DevHack'))+
        '<section class="l-s l-how" id="approach" data-off="170"><h2 class="rv">I ask first, <em class="sc">then build</em></h2></section>'+
        '<section class="l-s l-3"><div class="l-n" role="group" aria-label="Three ways to draw a 3">'+['3','lean','hand'].map(pick).join('')+'</div>'+
          say('3',['versions of any flowchart','you describe. Pick one.'],'utildraw','UtilDraw')+'</section>'+
        number('l-2',cut(['2'],'l-2')+script('about')+mon('meetingiq'),
          say('About 2',['minutes after an <span class="l-nb">hour-long</span> call, everyone has their own summary.'],'meetingiq','MeetingIQ'))+
        number('l-1',cut(['tower'],'l-1',{h:1460,shade:'<linearGradient id="l-dusk" x2="0" y2="1"><stop offset=".12" stop-color="#0F3F78"/><stop offset=".34" stop-color="#7A5226"/></linearGradient>',lit:lights(),on:floors()}),
          say('1',['test, side&nbsp;by&nbsp;side with&nbsp;Salesforce.','The&nbsp;client chose&nbsp;my&nbsp;CRM.'],'crm','Real estate CRM'))+
        number('l-0',cut(['0'],'day')+script('left'),
          say('0 left.',['When the AI quota is gone,','your PDF still takes questions.'],'rag','Multi-modal RAG'))+
        '<section class="l-s l-500"><div class="l-n l-tap">'+Site.sky('night',0)+stars()+'</div>'+
          say('500+',['proposals nationwide.','Ours, the yellow one, won.'],'sih','Smart India Hackathon')+'</section>'+
        '<section class="l-s l-also"><h3 class="rv"><b>One more</b> national&nbsp;win, at&nbsp;Smart&nbsp;Agro&nbsp;Hackathon.</h3>'+
          '<p class="rv">I’ve hosted about 900 people, at three international IEEE&nbsp;conferences, and spoken twice at Microsoft&nbsp;Season&nbsp;of&nbsp;AI.</p></section>'+
        '<section class="l-s l-5"><div class="l-n">'+cut(['5'],'dawn')+script('now, about')+'</div>'+
          say('Now, about 5',['documents per loan application.','My part compares them.'],'','','On-site at L&amp;T&nbsp;Finance, for Utilitarian&nbsp;Labs.')+'</section>';
    },

    init:function(R){
      var quiet=Covers.quiet, off=[];
      function all(s){ return [].slice.call(R.querySelectorAll(s)); }
      function on(e,t,f){ e.addEventListener(t,f); off.push(function(){ e.removeEventListener(t,f); }); }

      // three versions, pick one
      var picks=all('.l-pick');
      picks.forEach(function(b){ on(b,'click',function(){ picks.forEach(function(p){ p.setAttribute('aria-pressed',p===b); }); }); });

      // the picture opens the story too. It presses the button below it, so that afterwards the focus comes back to something with a name
      all('.l-tap').forEach(function(e){ on(e,'click',function(){ e.parentNode.querySelector('.l-to').click(); }); });

      // One number is painted at a time: the one nearest to the middle of the screen. The others are pale paper until you get there.
      // Behind the stencil the sky stays back a little while the page goes by, so a number reads as a window and not as a print
      var parts=all('.l-s'), now=null, cuts=all('.l-cut').map(function(e){ return {e:e,far:e.querySelector('.l-far'),sky:e.querySelector('.sky')}; });
      if(!quiet) parts.forEach(function(s){ s.classList.add('l-wait'); });
      // The night is the one dark thing here: while it goes by behind the bar, the header's pale mist steps aside
      var night=R.querySelector('.l-500 .l-n'), dark=false;
      function frame(){
        var n=night.getBoundingClientRect(), is=n.top<104&&n.bottom>50;
        if(is!==dark) Site.clear(dark=is);
        if(quiet) return false;
        var H=innerHeight, m=H*(innerWidth>H?.46:.52), best=null, near=1e9, l=cuts.filter(function(c){ return !c.sky.classList.contains('off'); });
        parts.forEach(function(s){ var r=s.getBoundingClientRect(), d=Math.max(r.top-m,m-r.bottom,0); if(d<near){ near=d; best=s; } });
        l.forEach(function(c){ var r=c.e.getBoundingClientRect(); c.y=(r.top+r.height/2-H/2)*-.15; });
        if(best!==now){ if(now) now.classList.add('l-wait'); best.classList.remove('l-wait'); now=best; }
        l.forEach(function(c){ c.far.style.transform='translate3d(0,'+c.y.toFixed(1)+'px,0)'; });
        return false;
      }
      return {frame:frame,kill:function(){ off.forEach(function(f){ f(); }); Site.clear(false); }};
    }
  };
})();
