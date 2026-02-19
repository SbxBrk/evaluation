
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1,-1998112659,13];
FuzzerInjectionPoint(2);
const v1 = [-9007199254740991,127,-2,-65536,4294967296];
FuzzerInjectionPoint(3);
[v0];
FuzzerInjectionPoint(4);
const v4 = gc();
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    function f9(a10) {
FuzzerInjectionPoint(7);
        Number.NaN = Number;
FuzzerInjectionPoint(8);
        Number.MIN_SAFE_INTEGER;
FuzzerInjectionPoint(9);
        const v13 = [2323,-65537,-65536,-12,-3];
FuzzerInjectionPoint(10);
        v13[1] = v13;
FuzzerInjectionPoint(11);
        [-15,65536,-9223372036854775808];
FuzzerInjectionPoint(12);
        v13.includes(-16887n);
FuzzerInjectionPoint(13);
        return a6;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f9.caller;
FuzzerInjectionPoint(16);
    f9(a7);
FuzzerInjectionPoint(17);
    f9();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v20 = f5();
FuzzerInjectionPoint(20);
f5(v20, v0, v1);
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(22);
f5(f5, v20, v4);
FuzzerInjectionPoint(23);