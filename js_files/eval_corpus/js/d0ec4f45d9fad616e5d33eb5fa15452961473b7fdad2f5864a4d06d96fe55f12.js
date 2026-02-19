
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(3);
        const v10 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
        for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(5);
            const v12 = v10[9];
FuzzerInjectionPoint(6);
            v12 * v10;
FuzzerInjectionPoint(7);
            v10 != v12;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        function f15() {
FuzzerInjectionPoint(10);
            return f15;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        f15();
FuzzerInjectionPoint(13);
        const v17 = f15();
FuzzerInjectionPoint(14);
        %OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(15);
        const v18 = { ...a9, e: Array };
FuzzerInjectionPoint(16);
        return v17;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    let v19;
FuzzerInjectionPoint(19);
    try { v19 = f6(Array, a4, f2); } catch (e) {}
FuzzerInjectionPoint(20);
    const v20 = [2.2250738585072014e-308];
FuzzerInjectionPoint(21);
    const v21 = { 0: v20, 209: a5 };
FuzzerInjectionPoint(22);
    class C22 {

    }
FuzzerInjectionPoint(24);
    new C22();
FuzzerInjectionPoint(25);
    function f25(a26) {
FuzzerInjectionPoint(26);
        return v19;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    Uint16Array.toString = f25;
FuzzerInjectionPoint(29);
    return v19;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v27 = f2(9, Array, 9);
FuzzerInjectionPoint(32);
const v28 = f2();
FuzzerInjectionPoint(33);
class C29 extends Array {

}
FuzzerInjectionPoint(35);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(36);
f2(v28, v27, 9);