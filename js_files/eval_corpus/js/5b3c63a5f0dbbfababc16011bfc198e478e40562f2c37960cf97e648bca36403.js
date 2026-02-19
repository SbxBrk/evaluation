
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array();
FuzzerInjectionPoint(2);
const v3 = new BigUint64Array();
FuzzerInjectionPoint(3);
try { v1.sort(v3); } catch (e) {}
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    const v12 = {

        p(a9, a10) {
FuzzerInjectionPoint(7);
            a10 >>> a10;
FuzzerInjectionPoint(8);
            return BigUint64Array;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v12.p(f7, 1073741824);
FuzzerInjectionPoint(12);
    v12["p"]("p", "p");
FuzzerInjectionPoint(13);
    return f7;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v16 = f7();
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);
const v18 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(18);
function f19(a20, a21) {
FuzzerInjectionPoint(19);
    %OptimizeFunctionOnNextCall(v16);
FuzzerInjectionPoint(20);
    v16();
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
v18.toString = f19;
FuzzerInjectionPoint(23);
class C23 extends Set {

    [v18] = v18;

}