
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(5);
let v12 = -2147483649;
FuzzerInjectionPoint(6);
v12++;
FuzzerInjectionPoint(7);
function f15() {
FuzzerInjectionPoint(8);
    const v16 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
    let v18;
FuzzerInjectionPoint(10);
    try { v18 = new Int32Array(f5, v16, f5); } catch (e) {}
FuzzerInjectionPoint(11);
    const v19 = v18.constructor;
FuzzerInjectionPoint(12);
    try { new v19(v7, v12, v7); } catch (e) {}
FuzzerInjectionPoint(13);
    Int32Array[Int32Array] >>>= 3975;
FuzzerInjectionPoint(14);
    for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(15);
        const v23 = v22 - v22;
FuzzerInjectionPoint(16);
        v23 - v23;
FuzzerInjectionPoint(17);
        const v25 = v16[v22];
FuzzerInjectionPoint(18);
        function f26(a27, a28) {
FuzzerInjectionPoint(19);
            a27 ?? a27;
FuzzerInjectionPoint(20);
            a28 ?? a28;
FuzzerInjectionPoint(21);
            a28 ?? a28;
FuzzerInjectionPoint(22);
            const v34 = {

                set g(a33) {
FuzzerInjectionPoint(24);
                },

            };
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        const v35 = f26();
FuzzerInjectionPoint(28);
        v35 ?? v35;
FuzzerInjectionPoint(29);
        function f37(a38, a39, a40) {
FuzzerInjectionPoint(30);
            v35.a;
FuzzerInjectionPoint(31);
            for (const v42 in v2) {
FuzzerInjectionPoint(32);
                f15();
FuzzerInjectionPoint(33);
                %PrepareFunctionForOptimization(f15);
FuzzerInjectionPoint(34);
                f15();
FuzzerInjectionPoint(35);
                f15();
FuzzerInjectionPoint(36);
                %OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(37);
                f15();
FuzzerInjectionPoint(38);
            }
FuzzerInjectionPoint(39);
        }
FuzzerInjectionPoint(40);
        try { f37(3975); } catch (e) {}
FuzzerInjectionPoint(41);
        f37.d = f37;
FuzzerInjectionPoint(42);
        v25 != v25;
FuzzerInjectionPoint(43);
    }
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f15();
FuzzerInjectionPoint(46);
f15();
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(48);
f15();