
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    typeof C0;
FuzzerInjectionPoint(6);
    const v5 = new Float64Array(C0, C0);
FuzzerInjectionPoint(7);
    function f6(a7) {
FuzzerInjectionPoint(8);
        v5.byteLength;
FuzzerInjectionPoint(9);
        return f1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v12 = {

        get h() {
FuzzerInjectionPoint(13);
            return v2 instanceof "-4294967295";
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return f1;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();