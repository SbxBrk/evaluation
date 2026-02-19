
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Int8Array {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v3 = v2.length;
FuzzerInjectionPoint(5);
const v4 = new C1();
FuzzerInjectionPoint(6);
const t5 = v4?.constructor;
FuzzerInjectionPoint(7);
new t5();
FuzzerInjectionPoint(8);
let v8 = 0;
FuzzerInjectionPoint(9);
v8++;
FuzzerInjectionPoint(10);
v8 < 5;
FuzzerInjectionPoint(11);
const v13 = new Uint8ClampedArray();
FuzzerInjectionPoint(12);
function f15(a16, a17) {
FuzzerInjectionPoint(13);
    try { a16.toString(); } catch (e) {}
FuzzerInjectionPoint(14);
    const v19 = {

        [a16]: a16,

        d: WeakSet,

        [WeakSet]: a17,

        h: a16,

        [a17]: WeakSet,

        b: WeakSet,

    };
FuzzerInjectionPoint(22);
    const v20 = v19.d;
FuzzerInjectionPoint(23);
    try { new v20(); } catch (e) {}
FuzzerInjectionPoint(24);
    const v22 = v19?.d;
FuzzerInjectionPoint(25);
    const v23 = v22?.apply;
FuzzerInjectionPoint(26);
    try { new v23(v3, v19); } catch (e) {}
FuzzerInjectionPoint(27);
    let v25;
FuzzerInjectionPoint(28);
    try { v25 = new v22(); } catch (e) {}
FuzzerInjectionPoint(29);
    try { v25.delete(v13); } catch (e) {}
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v27 = f15(WeakSet, WeakSet);
FuzzerInjectionPoint(32);
v27 ?? v27;
FuzzerInjectionPoint(33);
const v32 = new Uint8Array(255);
FuzzerInjectionPoint(34);
const v33 = v32.find(f15);
FuzzerInjectionPoint(35);
const v34 = v33 ?? v33;
FuzzerInjectionPoint(36);
v34 ?? v34;