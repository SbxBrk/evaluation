
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483647,4294967295,-2];

const v1 = [-9007199254740992,-9223372036854775808];

[-128,1073741824,4294967295,0,2147483647,268435441];

-65536 == -65536;

[1381411019,-14,-365477145,45594];

const v8 = [256,128,2147483647,34517,256];

v8[2] = v8;

v8[4] = v8;

const v9 = [1024,9];

let v10;

try { v10 = v9.keys(); } catch (e) {}

try { v10.next(); } catch (e) {}

try { v9.unshift(v8); } catch (e) {}

function f13() {

    return v1;

}

f13.prototype;

const v15 = f13?.constructor;

let v16;

try { v16 = new v15(5); } catch (e) {}

v16.arguments;

f13.b = f13;

class C18 extends f13 {

    valueOf(a20, a21, a22) {

        const v24 = Symbol.iterator;

        const v33 = {

            [v24]() {

                let v26 = 10;

                const v32 = {

                    next() {

                        v26--;

                        const v30 = v26 == 0;

                        return { done: v30, value: v26 };

                    },

                };

                return v32;

            },

        };

        return v0;

    }

}

C18.prototype = C18;

try { new C18(); } catch (e) {}

C18.e = C18;

new C18();

new C18();

const v37 = new C18();

try { v37.some(C18); } catch (e) {}

const v39 = v37[1];

let v40 = v39 - v39;

v40--;

const v43 = this?.readline;

try { new v43(); } catch (e) {}

let v45;

try { v45 = this.readline(); } catch (e) {}

v45 ?? v45;

const v47 = this.console;

try { v47.profileEnd(); } catch (e) {}

let v49;

try { v49 = v47.profile(); } catch (e) {}

v49 ?? v49;

const v51 = v47.profileEnd();

v51 ?? v51;

const v53 = v51 ?? v51;

const v54 = v53 ?? v53;

v54 ?? v54;