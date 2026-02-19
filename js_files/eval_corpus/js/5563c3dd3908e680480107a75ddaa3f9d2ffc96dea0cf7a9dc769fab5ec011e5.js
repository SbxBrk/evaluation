
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 9007199254740990n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v13 = ("undefined").constructor.fromCharCode(1, 4294967296, F4, a9);
FuzzerInjectionPoint(7);
    const v15 = new Int16Array();
FuzzerInjectionPoint(8);
    function f16() {
FuzzerInjectionPoint(9);
        return v13;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f1.toString = f16;
FuzzerInjectionPoint(12);
    JSON.parse(JSON.stringify({ [f1]: v15 }));
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F4(F4, 257, 9007199254740990n, 257);
FuzzerInjectionPoint(15);