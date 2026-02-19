
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [[-9223372036854775808,2147483647,129,-9223372036854775808]];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    const v7 = a6?.constructor;
FuzzerInjectionPoint(6);
    try { v7(C2); } catch (e) {}
FuzzerInjectionPoint(7);
    const v17 = {

        c: C2,

        valueOf(a10, a11, a12, a13) {
FuzzerInjectionPoint(10);
            return a5;
FuzzerInjectionPoint(11);
        },

        a: a5,

        [Map](a15, a16) {
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return v17;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f19() {
FuzzerInjectionPoint(19);
    const v20 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(20);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(21);
        const v22 = v20[v21];
FuzzerInjectionPoint(22);
        v22 && v22;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    new f4(v1);
FuzzerInjectionPoint(25);
    return f4(...v20, ...v20, ...v1, 65536);
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f19();
FuzzerInjectionPoint(28);
f19();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(30);
f19();