
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i2 = 0, i3 = 10; i3; i3--) {

}

function f9(a10, a11, a12) {

    const v13 = `

        /\u{12345}\u{23456}[\ca]/mdvsgi;

    `;

    eval(v13);

    return f9;

}

const v19 = { type: "function" };

const v20 = new Worker(f9, v19);

v20.getMessage(Worker, Worker, v20, v19, v20);