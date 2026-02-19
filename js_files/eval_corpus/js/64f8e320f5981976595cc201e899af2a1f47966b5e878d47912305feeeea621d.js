
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(3);
    v1.constructor = f0;
FuzzerInjectionPoint(4);
    class C3 extends v1.constructor {

        1189984680;

    }
FuzzerInjectionPoint(7);
    function f5(a6) {
FuzzerInjectionPoint(8);
        return f0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    arguments.valueOf = f5;
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();