
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array();
FuzzerInjectionPoint(2);
new Float32Array(Uint32Array);
FuzzerInjectionPoint(3);
function f11() {
FuzzerInjectionPoint(4);
    return 9;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v15 = %WasmArray();
FuzzerInjectionPoint(7);
const v16 = [-195.9747112704382,NaN,639.4777101822372,-0.0,0.02378792146182207];
FuzzerInjectionPoint(8);
Reflect.defineProperty(v16, v16, v15);
FuzzerInjectionPoint(9);
gc();
FuzzerInjectionPoint(10);
const v21 = [-Infinity,-1000000000.0,-4.0,7.451107278660505,-1.4904073602501693e+308,-815.2448222965505,0.9847189811252784,0.6796754154741181,2.2077310757921804,NaN];
FuzzerInjectionPoint(11);
v21[65536] = [0.5157787241363359,-0.0,0.9978323768087467,Infinity,-2.787219375052656,715254.9294667249];
FuzzerInjectionPoint(12);
const v23 = { [v21]: v21 };
FuzzerInjectionPoint(13);
function F24(a26, a27, a28) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    this.b = a26;
FuzzerInjectionPoint(16);
    this.c = "QsRy";
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new F24("__proto__", 9, "QsRy");
FuzzerInjectionPoint(19);
new F24("__proto__", 37800, "__proto__");
FuzzerInjectionPoint(20);
new F24("boolean", 3857, "QsRy");
FuzzerInjectionPoint(21);
function f32() {
FuzzerInjectionPoint(22);
    class C33 {

    }
FuzzerInjectionPoint(24);
    const v35 = new ArrayBuffer();
FuzzerInjectionPoint(25);
    for (const v36 in v35) {
FuzzerInjectionPoint(26);
        typeof v36 === "bigint";
FuzzerInjectionPoint(27);
        function F40(a42, a43) {
FuzzerInjectionPoint(28);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
            const v44 = this.constructor;
FuzzerInjectionPoint(30);
            try { new v44(); } catch (e) {}
FuzzerInjectionPoint(31);
            const v47 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(32);
            for (let v48 = 0; v48 < 5; v48++) {
FuzzerInjectionPoint(33);
                [v47[v48],-163530867,v48];
FuzzerInjectionPoint(34);
            }
FuzzerInjectionPoint(35);
        }
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    function f51(a52, a53, a54, a55) {
FuzzerInjectionPoint(38);
        const v56 = {};
FuzzerInjectionPoint(39);
        v56.constructor.freeze(v56);
FuzzerInjectionPoint(40);
        return v56;
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    const v59 = f51(f51, f51, f51, f51);
FuzzerInjectionPoint(43);
    f51(v59, v59, v59, v59);
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f32();
FuzzerInjectionPoint(46);
f32();
FuzzerInjectionPoint(47);
const v63 = /MjL/mdvi;
FuzzerInjectionPoint(48);
const v64 = /[x]*/mudsg;
FuzzerInjectionPoint(49);
class C65 {

    static set d(a67) {
FuzzerInjectionPoint(51);
        v63[4] = v64;
FuzzerInjectionPoint(52);
    }

    constructor(a69) {
FuzzerInjectionPoint(54);
        v64.exec();
FuzzerInjectionPoint(55);
    }

}
FuzzerInjectionPoint(57);
class C71 extends C65 {

    static get a() {
FuzzerInjectionPoint(59);
    }

}
FuzzerInjectionPoint(61);
new C71();
FuzzerInjectionPoint(62);
%OptimizeMaglevOnNextCall(f32);
FuzzerInjectionPoint(63);
f32();