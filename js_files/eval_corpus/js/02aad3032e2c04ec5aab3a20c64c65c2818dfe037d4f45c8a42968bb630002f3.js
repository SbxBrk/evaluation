
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(8, { maxByteLength: 2147483647 });
FuzzerInjectionPoint(3);
const v8 = new Float64Array(v6);
FuzzerInjectionPoint(4);
const v9 = async (a10, a11, a12) => {
FuzzerInjectionPoint(5);
    v8.lastIndexOf(-14614);
FuzzerInjectionPoint(6);
    try { undefined.filter(); } catch (e) {}
FuzzerInjectionPoint(7);
    return Symbol;
FuzzerInjectionPoint(8);
    await Proxy;
FuzzerInjectionPoint(9);
};
FuzzerInjectionPoint(10);
v9();
FuzzerInjectionPoint(11);