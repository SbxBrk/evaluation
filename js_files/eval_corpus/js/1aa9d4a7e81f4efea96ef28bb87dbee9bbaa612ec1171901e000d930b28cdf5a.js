
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new WeakMap();
FuzzerInjectionPoint(2);
let v6;
FuzzerInjectionPoint(3);
try { v6 = v5.delete("POSITIVE_INFINITY"); } catch (e) {}
FuzzerInjectionPoint(4);
class C7 {

    1;

    268435440 = v6;

    static #h = WeakMap;

    set h(a9) {
FuzzerInjectionPoint(9);
        this[5];
FuzzerInjectionPoint(10);
        try { a9(this); } catch (e) {}
FuzzerInjectionPoint(11);
    }

    static ["POSITIVE_INFINITY"] = "l9id";

    static [WeakMap] = v5;

    static ["l9id"] = WeakMap;

}
FuzzerInjectionPoint(16);
const v12 = new C7();
FuzzerInjectionPoint(17);
v12[268435440] = v12;
FuzzerInjectionPoint(18);
new C7(v12, WeakMap);
FuzzerInjectionPoint(19);
const v14 = new C7();
FuzzerInjectionPoint(20);
function F15() {
FuzzerInjectionPoint(21);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(22);
    const v17 = this?.constructor;
FuzzerInjectionPoint(23);
    try { new v17(); } catch (e) {}
FuzzerInjectionPoint(24);
    function f19(a20) {
FuzzerInjectionPoint(25);
        return a20;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    Object.defineProperty(this, "f", { configurable: true, enumerable: true, set: f19 });
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
new F15();
FuzzerInjectionPoint(30);
for (const v24 in "POSITIVE_INFINITY") {
FuzzerInjectionPoint(31);
    function F25(a27, a28, a29) {
FuzzerInjectionPoint(32);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
        v12.f = v24;
FuzzerInjectionPoint(34);
        this.b = 9;
FuzzerInjectionPoint(35);
        new Float64Array(257);
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    new F25();
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v36 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(40);
const v37 = v36?.constructor;
FuzzerInjectionPoint(41);
try { new v37(v14, v14); } catch (e) {}
FuzzerInjectionPoint(42);
v36[102] = 122;
FuzzerInjectionPoint(43);
v36[79] = Uint8ClampedArray;
FuzzerInjectionPoint(44);
const v40 = { ...v36 };