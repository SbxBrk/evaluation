
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
9 | 9;
FuzzerInjectionPoint(2);
-51665 >> -51665;
FuzzerInjectionPoint(3);
let v6 = 4;
FuzzerInjectionPoint(4);
v6--;
FuzzerInjectionPoint(5);
-12941 | -12941;
FuzzerInjectionPoint(6);
new Uint32Array(184);
FuzzerInjectionPoint(7);
const v15 = new Int32Array(245);
FuzzerInjectionPoint(8);
try { v15.find(-1000000000.0); } catch (e) {}
FuzzerInjectionPoint(9);
129 != 129;
FuzzerInjectionPoint(10);
Float32Array.prototype = Float32Array;
FuzzerInjectionPoint(11);
new Float32Array(129);
FuzzerInjectionPoint(12);
class C21 {

}
FuzzerInjectionPoint(14);
C21.name = C21;
FuzzerInjectionPoint(15);
const v22 = new C21();
FuzzerInjectionPoint(16);
const v23 = v22?.constructor;
FuzzerInjectionPoint(17);
try { new v23(); } catch (e) {}
FuzzerInjectionPoint(18);
Object.defineProperty(v22, "entries", { writable: true, value: -4.0 });
FuzzerInjectionPoint(19);
class C26 {

}
FuzzerInjectionPoint(21);
const v27 = [];
FuzzerInjectionPoint(22);
function f28(a29, a30) {
FuzzerInjectionPoint(23);
    a29 ?? a29;
FuzzerInjectionPoint(24);
    Math.cbrt(65535 >> 65535);
FuzzerInjectionPoint(25);
    let v38 = ~Infinity;
FuzzerInjectionPoint(26);
    ++v38;
FuzzerInjectionPoint(27);
    !(!Infinity);
FuzzerInjectionPoint(28);
    let v42 = a29 + 65535;
FuzzerInjectionPoint(29);
    v42--;
FuzzerInjectionPoint(30);
    return v38;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
v27.toString = f28;
FuzzerInjectionPoint(33);
function f44() {
FuzzerInjectionPoint(34);
    const v48 = {

        [v27]: 3.0,

        ...C26,

        __proto__: v27,

        valueOf() {
FuzzerInjectionPoint(39);
            this[0] = this;
FuzzerInjectionPoint(40);
            this.reverse();
FuzzerInjectionPoint(41);
            const t1 = "dNd";
FuzzerInjectionPoint(42);
            t1.f = "dNd";
FuzzerInjectionPoint(43);
            const t4 = "dNd";
FuzzerInjectionPoint(44);
            t4[2699094064] -= v27;
FuzzerInjectionPoint(45);
            return v22;
FuzzerInjectionPoint(46);
        },

    };
FuzzerInjectionPoint(48);
    const v49 = v48.valueOf(v48, v48, v48, 3.0, v22);
FuzzerInjectionPoint(49);
    try { v49.entries(v49, v49, v48, v49); } catch (e) {}
FuzzerInjectionPoint(50);
    return v49;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
for (let v51 = 0; v51 < 100; v51++) {
FuzzerInjectionPoint(53);
    const v52 = f44();
FuzzerInjectionPoint(54);
    v52.entries = v52;
FuzzerInjectionPoint(55);
}