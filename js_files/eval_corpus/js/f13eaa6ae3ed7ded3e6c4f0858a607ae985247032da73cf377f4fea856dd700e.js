
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    m(a5, a6) {
FuzzerInjectionPoint(3);
        super[a6] = a6;
FuzzerInjectionPoint(4);
        typeof a5 === "bigint";
FuzzerInjectionPoint(5);
        return "bigint";
FuzzerInjectionPoint(6);
    }

    ["3"] = -5.0;

    #a;

    536870912 = -5.0;

}
FuzzerInjectionPoint(11);
new C3();
FuzzerInjectionPoint(12);
new C3();
FuzzerInjectionPoint(13);
new C3();
FuzzerInjectionPoint(14);
const v17 = Symbol.iterator;
FuzzerInjectionPoint(15);
function f19() {
FuzzerInjectionPoint(16);
    return BigInt64Array;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
class C21 {

}
FuzzerInjectionPoint(20);
const v22 = new C21();
FuzzerInjectionPoint(21);
class C23 extends C21 {

    [v22] = v22;

    static ["d"];

}
FuzzerInjectionPoint(25);
const v26 = new Uint32Array(3127);
FuzzerInjectionPoint(26);
new BigInt64Array(f19);
FuzzerInjectionPoint(27);
function f28() {
FuzzerInjectionPoint(28);
    return v26;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
let v29 = undefined;
FuzzerInjectionPoint(31);
const v30 = f28();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f28);
FuzzerInjectionPoint(33);
let v31 = f28();
FuzzerInjectionPoint(34);
[v29,v31,...BigInt64Array] = v30;
FuzzerInjectionPoint(35);
const v33 = {

    [v17]() {
FuzzerInjectionPoint(37);
    },

};