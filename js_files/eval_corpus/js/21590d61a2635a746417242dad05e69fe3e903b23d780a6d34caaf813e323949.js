
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
1000000.0 & 1000000.0;
FuzzerInjectionPoint(2);
const v8 = Date();
FuzzerInjectionPoint(3);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(4);
    a10 - a10;
FuzzerInjectionPoint(5);
    a12 !== a12;
FuzzerInjectionPoint(6);
    const v15 = {

        __proto__: v8,

        f: a12,

        c: a10,

        h: a10,

        ...Date,

        e: a10,

        b: 0.7456210437860027,

        g: 1e-15,

        f: a12,

        ...Date,

    };
FuzzerInjectionPoint(18);
    v15.c = v15;
FuzzerInjectionPoint(19);
    return v15;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f9(1000000.0, 0.7456210437860027, 1000000.0);
FuzzerInjectionPoint(22);
f9(8.376885275915637, -790.0774331957936, 0.11980433823693404);
FuzzerInjectionPoint(23);
f9(0.7456210437860027, 8.376885275915637);
FuzzerInjectionPoint(24);
function f19() {
FuzzerInjectionPoint(25);
    -(-1000.0);
FuzzerInjectionPoint(26);
    const v24 = {

        d: -1000.0,

        set c(a23) {
FuzzerInjectionPoint(29);
        },

    };
FuzzerInjectionPoint(31);
    return v24;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
class C25 extends f19 {

    d = f19;

}
FuzzerInjectionPoint(36);
const v26 = new C25();
FuzzerInjectionPoint(37);
new C25();
FuzzerInjectionPoint(38);
const v31 = new Int8Array(156);
FuzzerInjectionPoint(39);
const v32 = v31[1766];
FuzzerInjectionPoint(40);
Object.defineProperty(v26, 2, { configurable: true, get: f19 });
FuzzerInjectionPoint(41);
v26[0.7456210437860027];
FuzzerInjectionPoint(42);
gc({ execution: "async", type: "undefined" });
FuzzerInjectionPoint(43);
let v39;
FuzzerInjectionPoint(44);
try { v39 = v32.toString(); } catch (e) {}
FuzzerInjectionPoint(45);
v39 >>> v39;