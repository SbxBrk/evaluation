
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2];
FuzzerInjectionPoint(3);
    let v2 = -163530867;
FuzzerInjectionPoint(4);
    v2++;
FuzzerInjectionPoint(5);
    const v4 = { a: v2 };
FuzzerInjectionPoint(6);
    class C6 extends v1.constructor {

        1189984680;

    }
FuzzerInjectionPoint(9);
    function f8(a9) {
FuzzerInjectionPoint(10);
        return a9;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    arguments.valueOf = f8;
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();