
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F3("toString");
FuzzerInjectionPoint(5);
const v10 = gc * "MGHuI";
FuzzerInjectionPoint(6);
const v13 = new Uint16Array(1181);
FuzzerInjectionPoint(7);
const v16 = new Uint8Array(Uint8Array);
FuzzerInjectionPoint(8);
const v20 = new Uint32Array();
FuzzerInjectionPoint(9);
const v21 = {};
FuzzerInjectionPoint(10);
v21.c = v21;
FuzzerInjectionPoint(11);
function f22(a23, a24, a25) {
FuzzerInjectionPoint(12);
    function f26(a27, a28, a29, a30) {
FuzzerInjectionPoint(13);
        const v44 = {

            toString(a32, a33, a34, a35) {
FuzzerInjectionPoint(15);
                function f36(a37, a38, a39, a40) {
FuzzerInjectionPoint(16);
                    const v41 = { ...this };
FuzzerInjectionPoint(17);
                    try { v41.version(); } catch (e) {}
FuzzerInjectionPoint(18);
                }
FuzzerInjectionPoint(19);
                f36();
FuzzerInjectionPoint(20);
            },

        };
FuzzerInjectionPoint(22);
        try { v44.toString(v44, 2.1679193484440635e+307, Uint32Array, a29); } catch (e) {}
FuzzerInjectionPoint(23);
        return v44;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    const v46 = f26();
FuzzerInjectionPoint(26);
    const v47 = v46.toString;
FuzzerInjectionPoint(27);
    try { new v47(Int32Array, Int32Array, Int32Array, v13); } catch (e) {}
FuzzerInjectionPoint(28);
    v46.toString();
FuzzerInjectionPoint(29);
    function F50(a52, a53) {
FuzzerInjectionPoint(30);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    F50.d = F50;
FuzzerInjectionPoint(33);
    function f54() {
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    f54.e = f54;
FuzzerInjectionPoint(36);
    const v56 = new Uint16Array(v16, a23, a25);
FuzzerInjectionPoint(37);
    v56.d = v56;
FuzzerInjectionPoint(38);
    class C57 {

        #n(a59, a60) {
FuzzerInjectionPoint(40);
        }

    }
FuzzerInjectionPoint(42);
    C57.name = C57;
FuzzerInjectionPoint(43);
    C57.prototype = C57;
FuzzerInjectionPoint(44);
    try { v56(f54); } catch (e) {}
FuzzerInjectionPoint(45);
    const v63 = Symbol.name;
FuzzerInjectionPoint(46);
    v63.codePointAt(Symbol);
FuzzerInjectionPoint(47);
    const v65 = v63.substring(v63, a24);
FuzzerInjectionPoint(48);
    v65.length = v65;
FuzzerInjectionPoint(49);
    const v66 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(50);
    try { v66.every(Symbol); } catch (e) {}
FuzzerInjectionPoint(51);
    try { v66.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(52);
    let {...v69} = v21;
FuzzerInjectionPoint(53);
    v69.h = v69;
FuzzerInjectionPoint(54);
    v21.d = a25;
FuzzerInjectionPoint(55);
    const v70 = [2,Float64Array,v16,a25];
FuzzerInjectionPoint(56);
    try { v70.flat(); } catch (e) {}
FuzzerInjectionPoint(57);
    [Uint32Array,v20,v70];
FuzzerInjectionPoint(58);
    const v73 = [f54,v66,v16];
FuzzerInjectionPoint(59);
    let v74;
FuzzerInjectionPoint(60);
    try { v74 = v73.flat(); } catch (e) {}
FuzzerInjectionPoint(61);
    try { v74.pop(); } catch (e) {}
FuzzerInjectionPoint(62);
    try { v56.setDate(); } catch (e) {}
FuzzerInjectionPoint(63);
    v69.c = a23;
FuzzerInjectionPoint(64);
    let v77 = v69++;
FuzzerInjectionPoint(65);
    v77 >>> v77;
FuzzerInjectionPoint(66);
    v77--;
FuzzerInjectionPoint(67);
    return a24;
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
const v80 = f22(v20, v21, f22);
FuzzerInjectionPoint(70);
v80.d("f", v80, v10);
FuzzerInjectionPoint(71);
f22();
FuzzerInjectionPoint(72);
%OptimizeFunctionOnNextCall(f22);
FuzzerInjectionPoint(73);
f22(v16, f22, 2);