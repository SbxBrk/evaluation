
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();
FuzzerInjectionPoint(2);
const v4 = new Int8Array(4);
FuzzerInjectionPoint(3);
const v7 = new Uint32Array(255);
FuzzerInjectionPoint(4);
let v10;
FuzzerInjectionPoint(5);
try { v10 = BigUint64Array(Uint32Array, Uint32Array, BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(6);
v7[v10] = 4;
FuzzerInjectionPoint(7);
v7.buffer = v10;
FuzzerInjectionPoint(8);
v4 && v4;
FuzzerInjectionPoint(9);
const v12 = v1.__proto__;
FuzzerInjectionPoint(10);
try { v12(4, v12, WeakMap, 251, v1); } catch (e) {}
FuzzerInjectionPoint(11);
new BigUint64Array(251);
FuzzerInjectionPoint(12);
class C15 extends Int8Array {

    #m(a17, a18, a19) {
FuzzerInjectionPoint(14);
        let v16 = this;
FuzzerInjectionPoint(15);
        v16 -= v4;
FuzzerInjectionPoint(16);
        v7.__proto__;
FuzzerInjectionPoint(17);
    }

    static set a(a22) {
FuzzerInjectionPoint(19);
        a22(v1);
FuzzerInjectionPoint(20);
        a22 >> BigUint64Array;
FuzzerInjectionPoint(21);
        super[4];
FuzzerInjectionPoint(22);
    }

    static #f = v7;

    [Int8Array];

    static [v4] = WeakMap;

}