
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function F2(a4, a5) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    Object.defineProperty(this, "b", { enumerable: true, value: a5 });
FuzzerInjectionPoint(7);
    this.__lookupSetter__();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v7 = new F2(C0, v1);
FuzzerInjectionPoint(10);
const v9 = Array();
FuzzerInjectionPoint(11);
v9[3] = v7;
FuzzerInjectionPoint(12);
function f12(a13, a14) {
FuzzerInjectionPoint(13);
    const v15 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(14);
    const v16 = {};
FuzzerInjectionPoint(15);
    function f17(a18) {
FuzzerInjectionPoint(16);
        return f12(1000, -2019327355);
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    Object.defineProperty(v16, "set", { configurable: true, enumerable: true, value: f17 });
FuzzerInjectionPoint(19);
    const v21 = new Proxy(v15, v16);
FuzzerInjectionPoint(20);
    const v22 = `
FuzzerInjectionPoint(21);
        /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(22);
    `;
FuzzerInjectionPoint(23);
    JSON.parse(JSON.stringify({ h: v9, type: v22 }));
FuzzerInjectionPoint(24);
    v21[4] = v21;
FuzzerInjectionPoint(25);
    return F2;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
try { f12(Array, Array); } catch (e) {}