
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #p(a5, a6) {
FuzzerInjectionPoint(3);
        const v7 = super.b;
FuzzerInjectionPoint(4);
        try { new a6(-36030, v7, v7, a5); } catch (e) {}
FuzzerInjectionPoint(5);
        super.c = a5;
FuzzerInjectionPoint(6);
        return a6;
FuzzerInjectionPoint(7);
    }

    static b = -1000.0;

    static 0;

    d = 1000000000000.0;

    static 6;

    #e;

}
FuzzerInjectionPoint(14);
new C3();
FuzzerInjectionPoint(15);
new C3();
FuzzerInjectionPoint(16);
new C3();
FuzzerInjectionPoint(17);
[9007199254740990,60374,16,-9007199254740991,280664194,2057973891,-65292,-10,1000,-335598422];
FuzzerInjectionPoint(18);
[10000,8,8950,-8,-2,-4096];
FuzzerInjectionPoint(19);
[-4096,9007199254740991,-28360201,129,1293963749];
FuzzerInjectionPoint(20);
let v22 = new WebAssembly.Memory({ initial: 9, maximum: 14699, address: 'i32' });
FuzzerInjectionPoint(21);
try { v22.grow(); } catch (e) {}
FuzzerInjectionPoint(22);
function f25(a26, a27, a28) {
FuzzerInjectionPoint(23);
    try { a28.type(); } catch (e) {}
FuzzerInjectionPoint(24);
    const v30 = a28++;
FuzzerInjectionPoint(25);
    v30 >>> v30;
FuzzerInjectionPoint(26);
    new Set();
FuzzerInjectionPoint(27);
    const v34 = [3.0,0.3833305046268378,5.0,538.6410799545085,1000000000.0,-1000000000000.0,0.42671610529362636];
FuzzerInjectionPoint(28);
    const v37 = Array();
FuzzerInjectionPoint(29);
    v37[121] = Int8Array;
FuzzerInjectionPoint(30);
    Object.defineProperty(v37, 82, { writable: true, enumerable: true, value: v37 });
FuzzerInjectionPoint(31);
    v37.pop();
FuzzerInjectionPoint(32);
    ([-0.0,-1000000000.0,-4.104578421082294,272697.5454249114,2.0,785016.518775908,0.8739663641742147,-1e-15,0.0])["unshift"](Float64Array, v34);
FuzzerInjectionPoint(33);
    const v42 = new Int8Array();
FuzzerInjectionPoint(34);
    v42.join();
FuzzerInjectionPoint(35);
    const v46 = constructor();
FuzzerInjectionPoint(36);
    v46.constructor = SyntaxError;
FuzzerInjectionPoint(37);
    constructor(v46);
FuzzerInjectionPoint(38);
    function f48(a49, a50, a51, a52) {
FuzzerInjectionPoint(39);
        a51.pop();
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    f48.length = f48;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f25("toString", undefined, v22);
FuzzerInjectionPoint(44);
%OptimizeMaglevOnNextCall(f25);
FuzzerInjectionPoint(45);
new Float64Array(128);
FuzzerInjectionPoint(46);
try { new this(f25); } catch (e) {}
FuzzerInjectionPoint(47);
this.console.profileEnd();
FuzzerInjectionPoint(48);
function f61() {
FuzzerInjectionPoint(49);
    for (let v62 = 0; v62 < 5; v62++) {
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
function f63() {
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
const v64 = {};