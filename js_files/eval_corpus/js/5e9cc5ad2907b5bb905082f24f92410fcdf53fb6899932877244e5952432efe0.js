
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
        v6[1] = v6;
FuzzerInjectionPoint(6);
        v6.push(a4);
FuzzerInjectionPoint(7);
        const v9 = new WeakSet(v6);
FuzzerInjectionPoint(8);
        v9.constructor = f3;
FuzzerInjectionPoint(9);
        for (const v11 of "execution") {
FuzzerInjectionPoint(10);
            gc("async");
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return WeakSet;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f3(f3);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F0(F0);
FuzzerInjectionPoint(17);