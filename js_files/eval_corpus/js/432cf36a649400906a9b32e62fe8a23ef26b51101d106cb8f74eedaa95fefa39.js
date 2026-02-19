
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1;
FuzzerInjectionPoint(2);
class C3 {

    static #m(a5) {
FuzzerInjectionPoint(4);
        super.e;
FuzzerInjectionPoint(5);
        const v7 = v0--;
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            super.m(-43264, v7);
FuzzerInjectionPoint(8);
        } catch(e9) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return v0;
FuzzerInjectionPoint(11);
    }

    8;

    [-43264] = -43264;

    e;

    #h = -11;

}
FuzzerInjectionPoint(17);
new C3();
FuzzerInjectionPoint(18);
new C3();
FuzzerInjectionPoint(19);
new C3();
FuzzerInjectionPoint(20);
[0.4362301561949883];
FuzzerInjectionPoint(21);
[-902.6307039603037,3.0,280.48125010930244,408204.1203372895,-751.2225980045177,1.0,-5.6865480141446545];
FuzzerInjectionPoint(22);
[0.0,-Infinity,968370.8390042048,1000000000000.0,-1000000.0,4.0,0.11598807949210532,130.5549112354356];
FuzzerInjectionPoint(23);
[2.996883093792027,0.6634562432264164,-664169.7634264799,-404499.7421599721,-1000000000.0,Infinity];
FuzzerInjectionPoint(24);
const v17 = [1000.0,493.28153577980356,852995.5261034647,-966229.5421820353,-7.345342484110404];
FuzzerInjectionPoint(25);
[-3.0,1e-15,-2.220446049250313e-16,-1000000000000.0,-1000000000000.0,-1.0];
FuzzerInjectionPoint(26);
function f22(a23, a24, a25, a26) {
FuzzerInjectionPoint(27);
    const v28 = this.console;
FuzzerInjectionPoint(28);
    v28.profileEnd();
FuzzerInjectionPoint(29);
    v28.profile();
FuzzerInjectionPoint(30);
    function f32(a33) {
FuzzerInjectionPoint(31);
        let v35;
FuzzerInjectionPoint(32);
        try { v35 = ("callee").localeCompare(this); } catch (e) {}
FuzzerInjectionPoint(33);
        return v35;
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    this[Symbol.toPrimitive] = f32;
FuzzerInjectionPoint(36);
    const v38 = this.console;
FuzzerInjectionPoint(37);
    v38.warn(v38, this, v17);
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f22(f22(-536870912, Uint8Array, 10000), Uint8Array, -536870912, f22);