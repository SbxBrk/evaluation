
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f4(a5) {
FuzzerInjectionPoint(4);
        const v7 = [[2.2250738585072014e-308,-Infinity,9.422001604371111e+307,0.07590812452980578,-4.0]];
FuzzerInjectionPoint(5);
        v7[2] = Float32Array;
FuzzerInjectionPoint(6);
        v7[1] = v7;
FuzzerInjectionPoint(7);
        v7.push(a5);
FuzzerInjectionPoint(8);
        const v10 = new WeakSet(v7);
FuzzerInjectionPoint(9);
        v10.constructor = f4;
FuzzerInjectionPoint(10);
        for (const v12 of "execution") {
FuzzerInjectionPoint(11);
            gc("async");
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return a3;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f4(f4);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F1();
FuzzerInjectionPoint(18);