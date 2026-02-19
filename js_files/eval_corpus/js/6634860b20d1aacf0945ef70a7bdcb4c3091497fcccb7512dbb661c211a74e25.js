
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v10 = {

        m(a2, a3) {
FuzzerInjectionPoint(4);
            for (let v4 = 0; v4 < 25; v4++) {
FuzzerInjectionPoint(5);
                Number.parseInt(([4,-61572,9,1957989437,1073741824,128,-2])[v4] + v4, v4);
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            return this;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C11 extends f0 {

}
FuzzerInjectionPoint(14);
const v12 = new C11();
FuzzerInjectionPoint(15);
const v13 = { ...v12 };
FuzzerInjectionPoint(16);
const v14 = v13.m(f0, v12, C11, v13);
FuzzerInjectionPoint(17);
function f15(a16) {
FuzzerInjectionPoint(18);
    const v19 = new Float32Array(v12, a16, v14);
FuzzerInjectionPoint(19);
    v19[0] = 1.2042775135010892e+308;
FuzzerInjectionPoint(20);
    return Float32Array;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f15(v13);
FuzzerInjectionPoint(23);
f15();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(25);
f15();