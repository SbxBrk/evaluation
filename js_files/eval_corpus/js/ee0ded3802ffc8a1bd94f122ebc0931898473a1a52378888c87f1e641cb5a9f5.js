
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #b = "size";

}
FuzzerInjectionPoint(4);
const v4 = new C3("boolean", "throw");
FuzzerInjectionPoint(5);
const v5 = new C3("size", "throw");
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6.length = f6;
FuzzerInjectionPoint(9);
function f7(a8, a9) {
FuzzerInjectionPoint(10);
    const v20 = {

        valueOf(a11, a12, a13, a14) {
FuzzerInjectionPoint(12);
            Object.defineProperty(a12, 3, { writable: true, value: this });
FuzzerInjectionPoint(13);
            const t1 = {};
FuzzerInjectionPoint(14);
            t1.h = a14;
FuzzerInjectionPoint(15);
            function f16() {
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            const v17 = {};
FuzzerInjectionPoint(18);
            function f18() {
FuzzerInjectionPoint(19);
                for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(20);
                }
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
            v17.h = a14;
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    return v20;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
Object.defineProperty(v4, 3, { enumerable: true, value: v4 });
FuzzerInjectionPoint(28);
const v21 = f7("size", v5);
FuzzerInjectionPoint(29);
try { v21.valueOf(f7, v4, v4, C3); } catch (e) {}
FuzzerInjectionPoint(30);
[];
FuzzerInjectionPoint(31);
for (let i28 = 0; i28 < 6; i28++) {
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
const v36 = new Int16Array();
FuzzerInjectionPoint(34);
try { v36(691); } catch (e) {}
FuzzerInjectionPoint(35);
let v38 = {};
FuzzerInjectionPoint(36);
function f39() {
FuzzerInjectionPoint(37);
    const v41 = new Float64Array();
FuzzerInjectionPoint(38);
    v41 >>> v41;
FuzzerInjectionPoint(39);
    v41 * v41;
FuzzerInjectionPoint(40);
    let v44 = undefined;
FuzzerInjectionPoint(41);
    v38 || v38;
FuzzerInjectionPoint(42);
    v38--;
FuzzerInjectionPoint(43);
    v44 = v41;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
let v49 = f39();
FuzzerInjectionPoint(46);
v49++;
FuzzerInjectionPoint(47);
%PrepareFunctionForOptimization(f39);
FuzzerInjectionPoint(48);
%OptimizeMaglevOnNextCall(f39);
FuzzerInjectionPoint(49);
f39();