
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 55;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
class C5 {

    constructor(a7) {
FuzzerInjectionPoint(5);
        const v8 = this.constructor;
FuzzerInjectionPoint(6);
        try { new v8(); } catch (e) {}
FuzzerInjectionPoint(7);
        a7 & a7;
FuzzerInjectionPoint(8);
        [2.0,-4.0,0.4204138931175616,-882598.0727558746,0.5986900293822632];
FuzzerInjectionPoint(9);
        [3.0,-1e-15,1.3074557225486245,5.0,-0.0,-1e-15,786073.7973664771,2.2250738585072014e-308,5.0];
FuzzerInjectionPoint(10);
        let v14 = -9007199254740990;
FuzzerInjectionPoint(11);
        let v15 = 9.098559958488789;
FuzzerInjectionPoint(12);
        v15++;
FuzzerInjectionPoint(13);
        const v17 = -4.0 / v15;
FuzzerInjectionPoint(14);
        const v18 = v14++;
FuzzerInjectionPoint(15);
        v14 & v17;
FuzzerInjectionPoint(16);
        Math.tan(v17);
FuzzerInjectionPoint(17);
        v14 ?? v17;
FuzzerInjectionPoint(18);
        -v18;
FuzzerInjectionPoint(19);
        Math.expm1(v18);
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
new C5();

new C5();
FuzzerInjectionPoint(24);
([-38348,-128,5,2,64]).unshift();
FuzzerInjectionPoint(25);
class C29 {

}

const t26 = (4096).constructor;
FuzzerInjectionPoint(28);
const v33 = new t26();

const t28 = 4096;
FuzzerInjectionPoint(30);
t28[268435440] = v33;
FuzzerInjectionPoint(31);
[2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(32);
for (let v35 = 0; v35 < 5; v35++) {
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
new C29();

[];
FuzzerInjectionPoint(36);
new Uint16Array();

class C40 {

    #valueOf(a42, a43, a44) {
FuzzerInjectionPoint(39);
    }

}
FuzzerInjectionPoint(41);
try { C40.apply(Float64Array); } catch (e) {}
FuzzerInjectionPoint(42);
Float64Array.length = Float64Array;

class C47 extends Map {

}