
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [1194,-12,127,-4294967297,19585,16,-4,-9007199254740990,9007199254740992,-1073741824];
FuzzerInjectionPoint(3);
    const v3 = Array[5];
FuzzerInjectionPoint(4);
    function f4(a5) {
FuzzerInjectionPoint(5);
        Array instanceof Array;
FuzzerInjectionPoint(6);
        Array.__proto__ = v1;
FuzzerInjectionPoint(7);
        return f4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4(f0);
FuzzerInjectionPoint(10);
    f4(v3);
FuzzerInjectionPoint(11);
    return v1;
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
FuzzerInjectionPoint(17);