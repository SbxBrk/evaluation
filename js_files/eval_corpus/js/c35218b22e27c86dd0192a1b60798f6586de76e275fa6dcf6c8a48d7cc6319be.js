
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = -48309;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v4 = new F1();
FuzzerInjectionPoint(6);
const v6 = Array(v4, Int16Array, v4);
FuzzerInjectionPoint(7);
function f8(a9, a10) {
FuzzerInjectionPoint(8);
    const v11 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(9);
    const v12 = {};
FuzzerInjectionPoint(10);
    function f13(a14) {
FuzzerInjectionPoint(11);
        return f8(1000);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    Object.defineProperty(v12, "set", { configurable: true, enumerable: true, value: f13 });
FuzzerInjectionPoint(14);
    const v17 = new Proxy(v11, v12);
FuzzerInjectionPoint(15);
    JSON.parse(JSON.stringify({ h: v6 }, a9, JSON));
FuzzerInjectionPoint(16);
    v17[4] = v17;
FuzzerInjectionPoint(17);
    return a10;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
try { f8(); } catch (e) {}
FuzzerInjectionPoint(20);