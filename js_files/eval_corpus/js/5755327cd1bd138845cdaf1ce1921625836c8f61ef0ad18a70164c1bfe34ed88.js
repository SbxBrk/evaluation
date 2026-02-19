
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        const v6 = [[2.2250738585072014e-308,-Infinity,9.422001604371111e+307,0.07590812452980578,-4.0]];
FuzzerInjectionPoint(5);
        v6.push(a4);
FuzzerInjectionPoint(6);
        const v9 = new WeakSet(v6);
FuzzerInjectionPoint(7);
        v9.constructor;
FuzzerInjectionPoint(8);
        for (const v12 of "execution") {
FuzzerInjectionPoint(9);
            gc("async");
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return v9;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f3(f3);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F0();
FuzzerInjectionPoint(16);