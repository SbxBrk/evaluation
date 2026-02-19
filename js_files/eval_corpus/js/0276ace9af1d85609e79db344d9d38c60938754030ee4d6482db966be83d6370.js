
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Set();
FuzzerInjectionPoint(2);
[4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
new C3();
FuzzerInjectionPoint(6);
new C3();
FuzzerInjectionPoint(7);
new C3();
FuzzerInjectionPoint(8);
function f7() {
FuzzerInjectionPoint(9);
    const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(10);
    class C10 extends Uint32Array {

    }
FuzzerInjectionPoint(12);
    const v11 = new C10();
FuzzerInjectionPoint(13);
    function f12(a13, a14, a15) {
FuzzerInjectionPoint(14);
        function f16(a17, a18, a19) {
FuzzerInjectionPoint(15);
            for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(16);
                v11[71];
FuzzerInjectionPoint(17);
                Date();
FuzzerInjectionPoint(18);
                a17 = C10;
FuzzerInjectionPoint(19);
                "p" + v20;
FuzzerInjectionPoint(20);
            }
FuzzerInjectionPoint(21);
            return a13;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        const v26 = f16();
FuzzerInjectionPoint(24);
        f16();
FuzzerInjectionPoint(25);
        return v26;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    f12(f12, Uint32Array, v11);
FuzzerInjectionPoint(28);
    const v29 = f12();
FuzzerInjectionPoint(29);
    %OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(30);
    f12(Uint32Array, v11, v29);
FuzzerInjectionPoint(31);
    let v31 = v8.pop();
FuzzerInjectionPoint(32);
    v31 % v31;
FuzzerInjectionPoint(33);
    v31--;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f7.length;
FuzzerInjectionPoint(36);
f7.arguments = f7;
FuzzerInjectionPoint(37);
f7();
FuzzerInjectionPoint(38);
f7();
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(40);
f7();
FuzzerInjectionPoint(41);
class C38 {

}