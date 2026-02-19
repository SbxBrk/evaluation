
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(4096, 4096, 4096);
FuzzerInjectionPoint(2);
const v3 = new Uint16Array();
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    v3[4096] ??= a5;
FuzzerInjectionPoint(6);
    new Map();
FuzzerInjectionPoint(7);
    v2.byteOffset;
FuzzerInjectionPoint(8);
    function f10() {
FuzzerInjectionPoint(9);
        return v3;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f11() {
FuzzerInjectionPoint(12);
        f10 = f11;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f11();
FuzzerInjectionPoint(15);
    v6.fill();
FuzzerInjectionPoint(16);
    return f4;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f4(Uint16Array).call(Uint16Array, v3, 4096);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(20);
f4(Uint16Array);
FuzzerInjectionPoint(21);