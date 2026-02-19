
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Nfoo(?!bar)bazo(?<!)/mvsiy;
FuzzerInjectionPoint(2);
v0.dotAll = v0;
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
const v3 = new Int16Array();
FuzzerInjectionPoint(6);
const v5 = new BigInt64Array(C1, C1, v0);
FuzzerInjectionPoint(7);
const v6 = [2050773698,-4294967296,6,3,-716370108,-9007199254740992];
FuzzerInjectionPoint(8);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(9);
    a10.toString(v6, v3, Int16Array).toString();
FuzzerInjectionPoint(10);
    const v13 = { __proto__: v6 };
FuzzerInjectionPoint(11);
    return Int16Array;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f15() {
FuzzerInjectionPoint(14);
    const v16 = { isExtensible: f7 };
FuzzerInjectionPoint(15);
    v16.isExtensible(v16, v16, v5);
FuzzerInjectionPoint(16);
    const v18 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(17);
    v18.concat(v18, v16, v3);
FuzzerInjectionPoint(18);
    for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(19);
        f7(v20, v20, v6);
FuzzerInjectionPoint(20);
        f7(v20, v20, v6);
FuzzerInjectionPoint(21);
        class C23 extends Uint8ClampedArray {

        }
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f15();
FuzzerInjectionPoint(26);
f15();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(28);
f15();