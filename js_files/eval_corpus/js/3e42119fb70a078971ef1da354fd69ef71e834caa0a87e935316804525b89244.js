
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(3813);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return v2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = new ArrayBuffer(33, { maxByteLength: 3138881235 });
FuzzerInjectionPoint(6);
const v10 = new BigUint64Array(v8);
FuzzerInjectionPoint(7);
function f11(a12, a13) {
FuzzerInjectionPoint(8);
    return a13;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v15 = Symbol.species;
FuzzerInjectionPoint(11);
f11[v15] = f3;
FuzzerInjectionPoint(12);
v10.constructor = f11;
FuzzerInjectionPoint(13);
class C16 {

}
FuzzerInjectionPoint(15);
class C17 extends C16 {

    constructor(a19, a20, a21) {
FuzzerInjectionPoint(17);
        super();
FuzzerInjectionPoint(18);
        v10.slice();
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C17(Symbol, v15, Symbol);