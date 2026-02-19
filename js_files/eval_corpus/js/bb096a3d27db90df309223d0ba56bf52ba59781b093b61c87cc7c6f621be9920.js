
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    let v8 = 1;
FuzzerInjectionPoint(4);
    v8--;
FuzzerInjectionPoint(5);
    const v12 = ("undefined").constructor.fromCharCode(v8, 4294967296, F2, a7);
FuzzerInjectionPoint(6);
    v12.blink().replaceAll(v12);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F2(421002910, 4294967296, F2, 421002910);
FuzzerInjectionPoint(9);