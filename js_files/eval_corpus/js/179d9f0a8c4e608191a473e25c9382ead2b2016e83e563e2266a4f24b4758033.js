
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-1.7976931348623157e+308,-1.3747993492623358,-5.0,-1.2948820802556047e+308,0.4824094051358455,-1.1180935389154486e+308,NaN];
FuzzerInjectionPoint(2);
const v1 = [-903.2404440729855,-1.7976931348623157e+308,-994806.6266628688,1000000000000.0,0.0,6.615813858888959];
FuzzerInjectionPoint(3);
const v2 = [1.6981741470837675e+308,1.2883877020299831e+308,-463568.87349286093,0.47922872122166604,3.0,-3.1826021882532345,2.0];
FuzzerInjectionPoint(4);
function F3(a5) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    this.h = a5;
FuzzerInjectionPoint(7);
    this.b = a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v6 = new F3(v2);
FuzzerInjectionPoint(10);
const v7 = new F3(v1);
FuzzerInjectionPoint(11);
new F3(v7);
FuzzerInjectionPoint(12);
class C9 {

    c = v6;

    static n(a11, a12, a13, a14) {
FuzzerInjectionPoint(15);
        super.c = this;
FuzzerInjectionPoint(16);
        return a11;
FuzzerInjectionPoint(17);
    }

    static #n(a16, a17, a18, a19) {
FuzzerInjectionPoint(19);
        const v21 = Symbol.asyncDispose;
FuzzerInjectionPoint(20);
        this[v21] = v21;
FuzzerInjectionPoint(21);
        return v21;
FuzzerInjectionPoint(22);
    }

}
FuzzerInjectionPoint(24);
new C9();
FuzzerInjectionPoint(25);
new C9();
FuzzerInjectionPoint(26);
new C9();
FuzzerInjectionPoint(27);
const v26 = {};
FuzzerInjectionPoint(28);
v26.length = 512;
FuzzerInjectionPoint(29);
const v27 = [2.0291396354569037e+307,1000000000000.0,6.026000343227107,674285.3482460219,1e-15,1.0393243754485536e+308];
FuzzerInjectionPoint(30);
const v29 = [];
FuzzerInjectionPoint(31);
([-1.3574553894600022e+308,-508.45764811171665,-2.220446049250313e-16,0.11008066792776194,159079.7054667559,-7.846926850296672,1000000000.0,-2.220446049250313e-16,161498.00076074502])?.forEach;
FuzzerInjectionPoint(32);
const v34 = [1.6842356785931765e+308];
FuzzerInjectionPoint(33);
try { v34.every(); } catch (e) {}
FuzzerInjectionPoint(34);
const v38 = this.console;
FuzzerInjectionPoint(35);
const v39 = v38.profileEnd();
FuzzerInjectionPoint(36);
v39 ?? v39;
FuzzerInjectionPoint(37);
v38.profile();
FuzzerInjectionPoint(38);
const v43 = this?.String;
FuzzerInjectionPoint(39);
try { v43(1.0); } catch (e) {}
FuzzerInjectionPoint(40);
function f45(a46) {
FuzzerInjectionPoint(41);
    a46[5] = a46;
FuzzerInjectionPoint(42);
    try { ("callee").localeCompare(this); } catch (e) {}
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
Symbol.species = Symbol;
FuzzerInjectionPoint(45);
this[Symbol.toPrimitive] = f45;
FuzzerInjectionPoint(46);
const v52 = this.console;
FuzzerInjectionPoint(47);
v52.warn(v52, this);
FuzzerInjectionPoint(48);
Reflect.apply(v27.includes, v26, v29);