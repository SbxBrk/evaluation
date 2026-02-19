
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f6(a7, a8) {
FuzzerInjectionPoint(2);
    a7.toString();
FuzzerInjectionPoint(3);
    const v10 = { [WeakSet]: a8 };
FuzzerInjectionPoint(4);
    let v11;
FuzzerInjectionPoint(5);
    try { v11 = new v10(); } catch (e) {}
FuzzerInjectionPoint(6);
    try { v11.delete(); } catch (e) {}
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6(WeakSet);
FuzzerInjectionPoint(9);
const v16 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v16.find(f6);
FuzzerInjectionPoint(11);
function F18(a20, a21, a22) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    function F23(a25, a26, a27) {
FuzzerInjectionPoint(14);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    a21 >> a21;
FuzzerInjectionPoint(17);
    a21 > a21;
FuzzerInjectionPoint(18);
    this.g = "WoPes";
FuzzerInjectionPoint(19);
    this.a = 8n;
FuzzerInjectionPoint(20);
    this.d = "toString";
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v30 = {};
FuzzerInjectionPoint(23);
F18.a = F18;
FuzzerInjectionPoint(24);
const v32 = {};
FuzzerInjectionPoint(25);
v32[0] = v32;
FuzzerInjectionPoint(26);
Math.tan();
FuzzerInjectionPoint(27);