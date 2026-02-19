
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = [2.220446049250313e-16,-Infinity,1.2335180658742216e+308,-6.962514725305226,NaN,-1.0];
FuzzerInjectionPoint(4);
const v2 = [0.1800992092577267];
FuzzerInjectionPoint(5);
const v3 = [-1e-15,0.0,0.6986656966870088,0.6914794518215993,-714015.4521597321,4.0,2.0,-782.7114353775848];
FuzzerInjectionPoint(6);
try { v3.findLastIndex(v2); } catch (e) {}
FuzzerInjectionPoint(7);
try { v3.toString(); } catch (e) {}
FuzzerInjectionPoint(8);
let v7;
FuzzerInjectionPoint(9);
try { v7 = ("s").split(v1, v3); } catch (e) {}
FuzzerInjectionPoint(10);
try { v7.find(v1); } catch (e) {}
FuzzerInjectionPoint(11);
"sGB8x" == "sGB8x";
FuzzerInjectionPoint(12);
let v12 = 4096;
FuzzerInjectionPoint(13);
v12--;
FuzzerInjectionPoint(14);
const v15 = new Int8Array(v12);
FuzzerInjectionPoint(15);
new Uint32Array(7);
FuzzerInjectionPoint(16);
new Uint32Array(4);
FuzzerInjectionPoint(17);
function f22() {
FuzzerInjectionPoint(18);
    -4;
FuzzerInjectionPoint(19);
    const v28 = {

        valueOf() {
FuzzerInjectionPoint(21);
            function f27() {
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    for (let [v29,v30] of "s") {
FuzzerInjectionPoint(26);
        v28.a;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    Math.ceil();
FuzzerInjectionPoint(29);
    const v35 = -9007199254740991 << Int8Array;
FuzzerInjectionPoint(30);
    v35 | Int8Array;
FuzzerInjectionPoint(31);
    v35 >>> Int8Array;
FuzzerInjectionPoint(32);
    const v38 = [536870912,4];
FuzzerInjectionPoint(33);
    function f39() {
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    try { f39(); } catch (e) {}
FuzzerInjectionPoint(36);
    let v41;
FuzzerInjectionPoint(37);
    try { v41 = f39.call(); } catch (e) {}
FuzzerInjectionPoint(38);
    try { v41.unshift(v38); } catch (e) {}
FuzzerInjectionPoint(39);
    v38.valueOf = f39;
FuzzerInjectionPoint(40);
    const v43 = v28.a;
FuzzerInjectionPoint(41);
    v43 - v43;
FuzzerInjectionPoint(42);
    return f39;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
let v45;
FuzzerInjectionPoint(45);
try { v45 = f22.apply(Uint32Array); } catch (e) {}
FuzzerInjectionPoint(46);
class C46 {

    static {
FuzzerInjectionPoint(48);
        this.propertyIsEnumerable(C46);
FuzzerInjectionPoint(49);
    }

    static #m(a50, a51) {
FuzzerInjectionPoint(51);
        let v52 = new WebAssembly.Tag({parameters: ["f32", "i32", "i64", "i32", "f32", "i32"]});
FuzzerInjectionPoint(52);
        return this;
FuzzerInjectionPoint(53);
    }

    a = v15;

}
FuzzerInjectionPoint(56);
try { v45.flat(); } catch (e) {}
FuzzerInjectionPoint(57);
const v54 = f22();
FuzzerInjectionPoint(58);
v54.caller = v54;
FuzzerInjectionPoint(59);
%OptimizeMaglevOnNextCall(f22);
FuzzerInjectionPoint(60);
const v56 = f22().__lookupSetter__;
FuzzerInjectionPoint(61);
try { v56(4); } catch (e) {}