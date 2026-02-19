
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = Array(2175);
FuzzerInjectionPoint(8);
function f6() {
FuzzerInjectionPoint(9);
    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(10);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(11);
        v5.length ||= 2175;
FuzzerInjectionPoint(12);
        v1.a = v8;
FuzzerInjectionPoint(13);
        Object.defineProperty(v7, -2, { get: Array, set: f2 });
FuzzerInjectionPoint(14);
        const v9 = [-53112,128,19342,3,268435439,6,9223372036854775807];
FuzzerInjectionPoint(15);
        v9[0] = v9;
FuzzerInjectionPoint(16);
        v8++;
FuzzerInjectionPoint(17);
        new ArrayBuffer(v8, v7);
FuzzerInjectionPoint(18);
        const v13 = v7[v8];
FuzzerInjectionPoint(19);
        const v14 = v13 != v13;
FuzzerInjectionPoint(20);
        v14 || v14;
FuzzerInjectionPoint(21);
        v7 ** undefined;
FuzzerInjectionPoint(22);
        v14 || v14;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return f6;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f6();
FuzzerInjectionPoint(27);
f6();
FuzzerInjectionPoint(28);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(29);
f6();