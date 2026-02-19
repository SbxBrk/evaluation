
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array();
FuzzerInjectionPoint(2);
("function").normalize("NFKC");
FuzzerInjectionPoint(3);
const v8 = [0.3404125515056595,-7.148168457082472e+307,-801.8990533487378];
FuzzerInjectionPoint(4);
v8[1];
FuzzerInjectionPoint(5);
const v10 = [v8];
FuzzerInjectionPoint(6);
const v11 = [v8,-801.8990533487378,v10];
FuzzerInjectionPoint(7);
try { v11.copyWithin(-7.148168457082472e+307, 0.3404125515056595); } catch (e) {}
FuzzerInjectionPoint(8);
-3115n + -3115n;
FuzzerInjectionPoint(9);
function F17(a19, a20, a21, a22) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    function F23(a25, a26) {
FuzzerInjectionPoint(12);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
        a26.normalize();
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    Int16Array.prototype;
FuzzerInjectionPoint(16);
    const v30 = this?.constructor;
FuzzerInjectionPoint(17);
    try { new v30(a19, this, a19, this); } catch (e) {}
FuzzerInjectionPoint(18);
    const v32 = a21?.constructor;
FuzzerInjectionPoint(19);
    try { new v32(-3115n); } catch (e) {}
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v34 = new F17(-7.148168457082472e+307, v10, F17, 536870912n);
FuzzerInjectionPoint(22);
const v35 = new F17(-7.148168457082472e+307, v11, -7.148168457082472e+307, 512n);
FuzzerInjectionPoint(23);
v35.length = v35;
FuzzerInjectionPoint(24);
new F17(-801.8990533487378, v11, 536870912n, 512n);
FuzzerInjectionPoint(25);
const v37 = [2147483648,-2063868187,2147483647,1,16285,-15,56873];
FuzzerInjectionPoint(26);
try { v37.unshift(v34); } catch (e) {}
FuzzerInjectionPoint(27);
[-65537,9,-986334194,1000,-9223372036854775808,-1304874569,129];
FuzzerInjectionPoint(28);
const v40 = [257,128,1073741823,-256,7,-10,-4294967297];
FuzzerInjectionPoint(29);
const v41 = v40?.copyWithin;
FuzzerInjectionPoint(30);
try { new v41(v40, v40); } catch (e) {}
FuzzerInjectionPoint(31);
function f43() {
FuzzerInjectionPoint(32);
    return f43;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
([17631,59285,9007199254740990]).unshift(f43);
FuzzerInjectionPoint(35);
2 !== 2;
FuzzerInjectionPoint(36);