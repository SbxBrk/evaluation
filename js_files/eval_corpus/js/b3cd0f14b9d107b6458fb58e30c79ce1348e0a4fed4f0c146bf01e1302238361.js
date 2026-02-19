
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        return -4096;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v6 = {};
FuzzerInjectionPoint(6);
    const v9 = `source${-4294967296}isExtensible${eval}number`;
FuzzerInjectionPoint(7);
    const v11 = {

        valueOf() {
FuzzerInjectionPoint(9);
            super.e = -4096;
FuzzerInjectionPoint(10);
            return v9;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    const v12 = [1,37460,-11,2125561429];
FuzzerInjectionPoint(14);
    function f13(a14, a15) {
FuzzerInjectionPoint(15);
        return v12 - v12;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    eval();
FuzzerInjectionPoint(18);
    return f1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v19 = f1(f1, f1(), f1);
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(v19);
FuzzerInjectionPoint(22);
v19();