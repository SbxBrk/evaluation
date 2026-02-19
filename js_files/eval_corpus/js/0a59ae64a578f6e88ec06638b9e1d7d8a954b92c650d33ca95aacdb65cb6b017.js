
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return a3 in a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(6);
function f7() {
FuzzerInjectionPoint(7);
    const v9 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
    try { (4294967296).toPrecision(v0); } catch (e) {}
FuzzerInjectionPoint(9);
    const v15 = {

        valueOf(a13) {
FuzzerInjectionPoint(11);
            for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    v15.valueOf();
FuzzerInjectionPoint(16);
    for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(17);
        const v19 = v9[v18];
FuzzerInjectionPoint(18);
        const v20 = /Aa|bc/mdi;
FuzzerInjectionPoint(19);
        v20.toString = Date;
FuzzerInjectionPoint(20);
        const v21 = v20.constructor;
FuzzerInjectionPoint(21);
        v21.e = v21;
FuzzerInjectionPoint(22);
        class C23 extends WeakMap {

        }
FuzzerInjectionPoint(24);
        [v19];
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    return -163530867;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f7();
FuzzerInjectionPoint(29);
f7();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(31);
f7();