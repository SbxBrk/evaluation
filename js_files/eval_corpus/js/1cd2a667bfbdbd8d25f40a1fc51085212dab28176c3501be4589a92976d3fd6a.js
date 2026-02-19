
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-0.0,468837.3504419422,-8.723847998167273e+307,0.2916905820362411,0.6303412331982137,564448.0637372055,2.220446049250313e-16,-1000000000000.0,-1.7863042030702885e+308];
FuzzerInjectionPoint(2);
function F5(a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F5();
FuzzerInjectionPoint(6);
new F5(3.6325411976408084);
FuzzerInjectionPoint(7);
new F5(0.0);
FuzzerInjectionPoint(8);
try {
FuzzerInjectionPoint(9);
const t0 = 3.0;
FuzzerInjectionPoint(10);
new t0(F5);
FuzzerInjectionPoint(11);
} catch (e) {}
FuzzerInjectionPoint(12);
/9m\p{Script=Greek}/mdvsgi;
FuzzerInjectionPoint(13);
/a{12z}?/dgi;
FuzzerInjectionPoint(14);
function f15() {
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f15.length;
FuzzerInjectionPoint(17);
undefined ?? undefined;
FuzzerInjectionPoint(18);
function f20() {
FuzzerInjectionPoint(19);
    for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(20);
        v21 <= v21;
FuzzerInjectionPoint(21);
        v21 >>> v21;
FuzzerInjectionPoint(22);
        v21 >> v21;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    Object.defineProperty(Symbol, 2392, { writable: true, value: undefined });
FuzzerInjectionPoint(25);
    const v27 = delete Symbol[v0];
FuzzerInjectionPoint(26);
    v27 || v27;
FuzzerInjectionPoint(27);
    new Date();
FuzzerInjectionPoint(28);
    class C32 {

    }
FuzzerInjectionPoint(30);
    const v33 = new C32();
FuzzerInjectionPoint(31);
    v33[3] = v33;
FuzzerInjectionPoint(32);
    const v34 = new C32();
FuzzerInjectionPoint(33);
    v34[3] = v34;
FuzzerInjectionPoint(34);
    const v35 = new C32();
FuzzerInjectionPoint(35);
    v35[3] = v35;
FuzzerInjectionPoint(36);
    const v37 = Reflect.construct(Date, [-65537], Date);
FuzzerInjectionPoint(37);
    try { v37.getUTCMinutes(); } catch (e) {}
FuzzerInjectionPoint(38);
    let v40 = 1;
FuzzerInjectionPoint(39);
    v40--;
FuzzerInjectionPoint(40);
    const v42 = new Uint8ClampedArray(v40);
FuzzerInjectionPoint(41);
    Symbol[2392] = Symbol;
FuzzerInjectionPoint(42);
    const v44 = Symbol.toPrimitive;
FuzzerInjectionPoint(43);
    Symbol.for(v44.description);
FuzzerInjectionPoint(44);
    Object.defineProperty(v42, v44, { writable: true, enumerable: true, value: Date });
FuzzerInjectionPoint(45);
    function f48() {
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    try { f48.bind(3.0); } catch (e) {}
FuzzerInjectionPoint(48);
    function f50(a51) {
FuzzerInjectionPoint(49);
    }
FuzzerInjectionPoint(50);
    Object.defineProperty(v42, "valueOf", { get: f48, set: f50 });
FuzzerInjectionPoint(51);
    v42[0] = v42;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f20();
FuzzerInjectionPoint(54);
const v53 = f20();
FuzzerInjectionPoint(55);
v53 ?? v53;
FuzzerInjectionPoint(56);
%OptimizeMaglevOnNextCall(f20);
FuzzerInjectionPoint(57);
f20();