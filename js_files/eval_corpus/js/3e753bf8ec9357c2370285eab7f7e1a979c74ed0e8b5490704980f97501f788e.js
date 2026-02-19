
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v4 = {

        h: 11466,

        d: "number",

        f: "number",

        [-976.8494420057381]: 11466,

        210: 11466,

        ["number"]: -976.8494420057381,

        ..."number",

        g: "number",

        e: 11466,

        c: -976.8494420057381,

    };
FuzzerInjectionPoint(14);
    return v4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
function f9(a10, a11) {
FuzzerInjectionPoint(20);
    return 3953;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
Int16Array[Symbol.toPrimitive] = f9;
FuzzerInjectionPoint(23);
try {
FuzzerInjectionPoint(24);
    eval("sign");
FuzzerInjectionPoint(25);
} catch(e19) {
FuzzerInjectionPoint(26);
    let v20 = e19.stack;
FuzzerInjectionPoint(27);
    Date.parse(v20 += Int16Array);
FuzzerInjectionPoint(28);
}