
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v4 = [-2147483649,35359,-1944334241,-8,6];
FuzzerInjectionPoint(4);
    v4[65] += 389533262;
FuzzerInjectionPoint(5);
    const v9 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(6);
    const v11 = new Int8Array(v9);
FuzzerInjectionPoint(7);
    v11.set(v4);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F0(F0, F0);
FuzzerInjectionPoint(10);