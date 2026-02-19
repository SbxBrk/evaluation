
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    c;

    #m(a5, a6) {
FuzzerInjectionPoint(4);
        /l75/mdvsgiy;
FuzzerInjectionPoint(5);
        /(1(x)(x)(x)\2*)/muds;
FuzzerInjectionPoint(6);
        /(?=.)(\x01(ab))/dvg;
FuzzerInjectionPoint(7);
        super[-14] = a6;
FuzzerInjectionPoint(8);
        return -14;
FuzzerInjectionPoint(9);
    }

    static {
FuzzerInjectionPoint(11);
        const v14 = { execution: "sync", type: "major" };
FuzzerInjectionPoint(12);
        v14.execution;
FuzzerInjectionPoint(13);
        gc(v14);
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
const v17 = new C3();
FuzzerInjectionPoint(17);
const v18 = new C3();
FuzzerInjectionPoint(18);
const v19 = new C3();
FuzzerInjectionPoint(19);
const v20 = v19?.constructor;
FuzzerInjectionPoint(20);
try { new v20(); } catch (e) {}
FuzzerInjectionPoint(21);
function f22() {
FuzzerInjectionPoint(22);
    return v19;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v23 = [-4,v18];
FuzzerInjectionPoint(25);
const v24 = [-14,v18,C3,f22];
FuzzerInjectionPoint(26);
const v25 = [v23];
FuzzerInjectionPoint(27);
function F26(a28, a29, a30) {
FuzzerInjectionPoint(28);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
    try { this.propertyIsEnumerable(C3); } catch (e) {}
FuzzerInjectionPoint(30);
    a28.c;
FuzzerInjectionPoint(31);
    try { a29.findLastIndex(this); } catch (e) {}
FuzzerInjectionPoint(32);
    a30 > a30;
FuzzerInjectionPoint(33);
    this.d = a28;
FuzzerInjectionPoint(34);
    this.h = a30;
FuzzerInjectionPoint(35);
    this.f = a28;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
const v35 = new F26(v19, v24, -4);
FuzzerInjectionPoint(38);
v35.d = v35;
FuzzerInjectionPoint(39);
const v36 = new F26(v17, v24, v18);
FuzzerInjectionPoint(40);
const v37 = new F26(v18, v25, "nX");
FuzzerInjectionPoint(41);
v37.e = v37;
FuzzerInjectionPoint(42);
class C38 {

}
FuzzerInjectionPoint(44);
try { C38(); } catch (e) {}
FuzzerInjectionPoint(45);
class C40 extends C38 {

    n(a42, a43) {
FuzzerInjectionPoint(47);
    }

    set f(a45) {
FuzzerInjectionPoint(49);
    }

}
FuzzerInjectionPoint(51);
const v46 = new C40();
FuzzerInjectionPoint(52);
try { v46.n(v25, v36); } catch (e) {}
FuzzerInjectionPoint(53);
const v48 = v46 >= C40;
FuzzerInjectionPoint(54);
v48 && v48;
FuzzerInjectionPoint(55);
v46[218] = C38;