
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
            function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(8);
                arguments.length;
FuzzerInjectionPoint(9);
                return f8;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            f8(v5, BigUint64Array, -9007199254740991);
FuzzerInjectionPoint(12);
            typeof C3;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        return f0;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f4();
FuzzerInjectionPoint(17);
    const v18 = f4();
FuzzerInjectionPoint(18);
    %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(19);
    f4();
FuzzerInjectionPoint(20);
    return v18;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0(f0(f0));
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();