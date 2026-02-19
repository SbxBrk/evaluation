
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-51020,-65535,15,22868,-4096];
FuzzerInjectionPoint(2);
const v1 = [-9223372036854775807,9007199254740990];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        v4[v5] >> v5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(9);
        const v10 = "p" + v8;
FuzzerInjectionPoint(10);
        class C12 {

        }
FuzzerInjectionPoint(12);
        function f13(a14, a15) {
FuzzerInjectionPoint(13);
            a14[13] = Int32Array;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        const v16 = f13(C12);
FuzzerInjectionPoint(16);
        class C17 {

            constructor(a19, a20) {
FuzzerInjectionPoint(18);
                this.e(v0);
FuzzerInjectionPoint(19);
                f13(this);
FuzzerInjectionPoint(20);
            }

            e = f13;

        }
FuzzerInjectionPoint(23);
        new C17(v16, v16);
FuzzerInjectionPoint(24);
        const v27 = new Uint16Array("p", Int16Array.name);
FuzzerInjectionPoint(25);
        v27[3] = v27;
FuzzerInjectionPoint(26);
        v1[v10] = v8;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    return f3;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
const v28 = f3();
FuzzerInjectionPoint(31);
f3();
FuzzerInjectionPoint(32);
const v30 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(33);
function f31(a32, a33) {
FuzzerInjectionPoint(34);
    %OptimizeFunctionOnNextCall(v28);
FuzzerInjectionPoint(35);
    v28();
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
v30.toString = f31;
FuzzerInjectionPoint(38);
class C35 extends Set {

    [v30] = v30;

}