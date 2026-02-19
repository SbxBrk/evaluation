
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [256,-2147483648,30806,-7,9,4294967295,536870887,9007199254740991];
FuzzerInjectionPoint(2);
const v1 = [65535,1073741825,2147483648];
FuzzerInjectionPoint(3);
const v2 = [-1704644885,12,536870912,-42772,-32381,-1073741824,-11,-115390389];
FuzzerInjectionPoint(4);
function F3(a5) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    try { this.toString(); } catch (e) {}
FuzzerInjectionPoint(7);
    a5.f = F3;
FuzzerInjectionPoint(8);
    const v8 = ([-47675,-64045,1376283592,4,2147483649,-65537,512,-16873,268435440,-2]).constructor;
FuzzerInjectionPoint(9);
    let v9;
FuzzerInjectionPoint(10);
    try { v9 = new v8(v0); } catch (e) {}
FuzzerInjectionPoint(11);
    Uint16Array.name;
FuzzerInjectionPoint(12);
    const v13 = new Uint16Array();
FuzzerInjectionPoint(13);
    v13[1769] = v13;
FuzzerInjectionPoint(14);
    this.f = v9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
try { new F3(v0); } catch (e) {}
FuzzerInjectionPoint(17);
new F3(v1);
FuzzerInjectionPoint(18);
const v16 = new F3(v2);
FuzzerInjectionPoint(19);
const v17 = new F3(v0);
FuzzerInjectionPoint(20);
let v18;
FuzzerInjectionPoint(21);
try { v18 = v17.propertyIsEnumerable(F3); } catch (e) {}
FuzzerInjectionPoint(22);
try { new Uint16Array(v18, Uint16Array, v16); } catch (e) {}
FuzzerInjectionPoint(23);
~(255 - 255);
FuzzerInjectionPoint(24);
new BigUint64Array();
FuzzerInjectionPoint(25);
let v28 = 4096 | 4096;
FuzzerInjectionPoint(26);
v28--;
FuzzerInjectionPoint(27);
let v31;
FuzzerInjectionPoint(28);
try { v31 = Int32Array.call(v0); } catch (e) {}
FuzzerInjectionPoint(29);
let v32;
FuzzerInjectionPoint(30);
try { v32 = Int32Array.from(); } catch (e) {}
FuzzerInjectionPoint(31);
try { v32.join(v0); } catch (e) {}
FuzzerInjectionPoint(32);
new Int32Array(4096);
FuzzerInjectionPoint(33);
const v35 = `
FuzzerInjectionPoint(34);
    const v37 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(35);
    class C38 extends Set {

        [v37] = C38;

    }
FuzzerInjectionPoint(38);
    try { v1.call(185); } catch (e) {}
FuzzerInjectionPoint(39);
    C38.a = C38;
FuzzerInjectionPoint(40);
`;
FuzzerInjectionPoint(41);
const v42 = eval(v35) ?? v31;
FuzzerInjectionPoint(42);
try { new v42(); } catch (e) {}