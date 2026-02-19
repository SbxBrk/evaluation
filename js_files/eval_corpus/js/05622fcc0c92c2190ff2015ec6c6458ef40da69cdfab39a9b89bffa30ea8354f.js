
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2() {
FuzzerInjectionPoint(3);
        return f2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    let v4 = 0;
FuzzerInjectionPoint(6);
    while ((() => {
FuzzerInjectionPoint(7);
            const v6 = v4 < 30271;
FuzzerInjectionPoint(8);
            !v6;
FuzzerInjectionPoint(9);
            return v6;
FuzzerInjectionPoint(10);
        })()) {
FuzzerInjectionPoint(11);
        v4++;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    class C9 {

        static g = "asyncIterator";

    }
FuzzerInjectionPoint(16);
    Float64Array[197] *= -163530867;
FuzzerInjectionPoint(17);
    function f11(a12) {
FuzzerInjectionPoint(18);
        return f11;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return f2;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(25);
f1();