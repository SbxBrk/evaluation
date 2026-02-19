
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C2 extends f0 {

    4096;

}
FuzzerInjectionPoint(6);
new C2();
FuzzerInjectionPoint(7);
new C2();
FuzzerInjectionPoint(8);
let v8 = 1n;
FuzzerInjectionPoint(9);
v8--;
FuzzerInjectionPoint(10);
function f11() {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new Float64Array();
FuzzerInjectionPoint(13);
const v15 = [1073741825,2147483647,8,-1355701431,5];
FuzzerInjectionPoint(14);
new Uint16Array();
FuzzerInjectionPoint(15);
const v18 = v15.findLastIndex;
FuzzerInjectionPoint(16);
try { v18(); } catch (e) {}
FuzzerInjectionPoint(17);
[268435440,-5488,-2147483649,536870889,-1246036791,-11,-350,20024,1000];
FuzzerInjectionPoint(18);
function F21(a23, a24) {
FuzzerInjectionPoint(19);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(20);
    const v25 = this.constructor;
FuzzerInjectionPoint(21);
    try { new v25(this); } catch (e) {}
FuzzerInjectionPoint(22);
    a23[703] = a23;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
try { new F21(); } catch (e) {}
FuzzerInjectionPoint(25);
new Int16Array();